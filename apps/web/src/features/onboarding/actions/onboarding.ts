"use server";

import { auth, canManageOnboarding } from "@KathavachakOS/auth";
import { db } from "@KathavachakOS/db";
import { auditLog, client, onboardingSessionsTable } from "@KathavachakOS/db/schema/index";
import { eq } from "drizzle-orm";
import { onboardingResponsesSchema, type OnboardingResponses } from "../types";
import { sendEmail } from "@/lib/email";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

/* ─── Validate Token ─────────────────────────────────────────── */

export type ValidateTokenResult =
  | { valid: true; sessionId: string; clientName: string | null }
  | { valid: false; reason: "not_found" | "expired" | "already_submitted" };

export async function validateInviteTokenAction(
  token: string
): Promise<ValidateTokenResult> {
  if (!token || token.trim().length === 0) {
    return { valid: false, reason: "not_found" };
  }

  const [session] = await db
    .select()
    .from(onboardingSessionsTable)
    .where(eq(onboardingSessionsTable.inviteToken, token.trim()))
    .limit(1);

  if (!session) {
    return { valid: false, reason: "not_found" };
  }

  if (session.status === "submitted" || session.status === "approved") {
    return { valid: false, reason: "already_submitted" };
  }

  if (session.tokenExpiresAt && session.tokenExpiresAt < new Date()) {
    return { valid: false, reason: "expired" };
  }

  return {
    valid: true,
    sessionId: session.id,
    clientName: session.clientName,
  };
}

/* ─── Save Draft ─────────────────────────────────────────────── */

export async function saveDraftAction(
  token: string,
  responses: Partial<OnboardingResponses>
): Promise<{ ok: boolean }> {
  await db
    .update(onboardingSessionsTable)
    .set({
      status: "draft",
      responses: responses as unknown as Record<string, unknown>,
      updatedAt: new Date(),
    })
    .where(eq(onboardingSessionsTable.inviteToken, token));

  return { ok: true };
}

/* ─── Submit Onboarding ──────────────────────────────────────── */

export type SubmitResult =
  | { ok: true; sessionId: string }
  | { ok: false; error: string };

export async function submitOnboardingAction(
  token: string,
  responses: OnboardingResponses
): Promise<SubmitResult> {
  try {
    // Server-side Zod validation check
    onboardingResponsesSchema.parse(responses);

    // Resolve workspace ID from client relationship
    const [clientWorkspaceRecord] = await db
      .select({ workspaceId: client.workspaceId })
      .from(client)
      .innerJoin(onboardingSessionsTable, eq(client.id, onboardingSessionsTable.clientId))
      .where(eq(onboardingSessionsTable.inviteToken, token))
      .limit(1);

    const [updated] = await db
      .update(onboardingSessionsTable)
      .set({
        status: "submitted",
        responses: responses as unknown as Record<string, unknown>,
        clientName: responses.basicInfo.fullName,
        clientEmail: responses.basicInfo.email,
        submittedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(onboardingSessionsTable.inviteToken, token))
      .returning({ id: onboardingSessionsTable.id });

    if (!updated) {
      return { ok: false, error: "Session not found." };
    }

    // Record audit log entry (workspace context)
    if (clientWorkspaceRecord?.workspaceId) {
      await db.insert(auditLog).values({
        workspaceId: clientWorkspaceRecord.workspaceId,
        action: "SUBMIT",
        entity: "ONBOARDING",
        entityId: updated.id,
        afterSnapshot: responses,
      });
    }

    // Trigger welcome email via Resend
    try {
      await sendEmail({
        to: responses.basicInfo.email,
        subject: "Welcome to Kathavachak | Onboarding Complete",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; line-height: 1.6; color: #111;">
            <h2 style="font-family: inherit; font-size: 20px; font-weight: 600; margin-bottom: 16px; color: #ea580c;">Welcome to Kathavachak</h2>
            <p>Hi ${responses.basicInfo.fullName || "Partner"},</p>
            <p>Thank you for completing your onboarding questionnaire. We have successfully received your brand narrative responses.</p>
            
            <h3 style="font-size: 14px; font-weight: 600; margin-top: 24px; margin-bottom: 8px; text-transform: uppercase; tracking-wider; color: #737373;">Next Steps</h3>
            <ol style="margin-left: 0; padding-left: 20px;">
              <li>Our editorial team will review your answers within 24-48 hours.</li>
              <li>We will reach out to schedule our 45-minute narrative kickoff call.</li>
              <li>We will start crafting your initial assets and strategy vectors.</li>
            </ol>

            <h3 style="font-size: 14px; font-weight: 600; margin-top: 24px; margin-bottom: 8px; text-transform: uppercase; tracking-wider; color: #737373;">Timeline</h3>
            <ul>
              <li>Strategy Review: 1-2 business days</li>
              <li>Kickoff Strategy Call: Scheduled within 3 business days</li>
              <li>Content Calendar Pack #1: Delivered within 7 business days of kickoff</li>
            </ul>

            <h3 style="font-size: 14px; font-weight: 600; margin-top: 24px; margin-bottom: 8px; text-transform: uppercase; tracking-wider; color: #737373;">Contact Person</h3>
            <p>If you have any questions in the meantime, feel free to reach out to us at <a href="mailto:hello@kathavachak.com" style="color: #ea580c; text-decoration: none;">hello@kathavachak.com</a> or directly to Tejas Bhor (Head of Onboarding) at <a href="mailto:tejas@kathavachak.com" style="color: #ea580c; text-decoration: none;">tejas@kathavachak.com</a>.</p>

            <p style="margin-top: 32px; font-size: 12px; color: #737373;">Best regards,<br>The Kathavachak Team</p>
          </div>
        `,
      });
    } catch (emailErr) {
      console.error("[submitOnboardingAction] Failed to send welcome email:", emailErr);
    }

    return { ok: true, sessionId: updated.id };
  } catch (err) {
    console.error("[submitOnboardingAction]", err);
    const message = err instanceof Error ? err.message : "Submission failed. Please try again.";
    return { ok: false, error: message };
  }
}

/* ─── Approve Submission ─────────────────────────────────────── */

export async function approveSubmissionAction(id: string): Promise<{ ok: boolean }> {
  try {
    // 1. Authenticate session
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session?.user) {
      throw new Error("Unauthorized: Please sign in first.");
    }

    // 2. Authorize permissions
    if (!canManageOnboarding(session.user.role)) {
      throw new Error("Forbidden: Insufficient privileges.");
    }

    await db
      .update(onboardingSessionsTable)
      .set({
        status: "approved",
        reviewedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(onboardingSessionsTable.id, id));

    // Resolve client id to activate client automatically
    const [sessionRecord] = await db
      .select({ clientId: onboardingSessionsTable.clientId })
      .from(onboardingSessionsTable)
      .where(eq(onboardingSessionsTable.id, id))
      .limit(1);

    if (sessionRecord?.clientId) {
      // Fetch workspace info
      const [clientRecord] = await db
        .select({ workspaceId: client.workspaceId, status: client.status })
        .from(client)
        .where(eq(client.id, sessionRecord.clientId))
        .limit(1);

      // Update client status to ACTIVE
      await db
        .update(client)
        .set({
          status: "ACTIVE",
          becameClientAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(client.id, sessionRecord.clientId));

      // Record audit log entry
      if (clientRecord?.workspaceId) {
        await db.insert(auditLog).values({
          workspaceId: clientRecord.workspaceId,
          userId: session.user.id,
          action: "APPROVE",
          entity: "ONBOARDING",
          entityId: id,
          beforeSnapshot: { status: clientRecord.status },
          afterSnapshot: { status: "ACTIVE" },
        });
      }
    }

    revalidatePath("/submissions");
    revalidatePath(`/submissions/${id}`);
    if (sessionRecord?.clientId) {
      revalidatePath(`/clients/${sessionRecord.clientId}`);
    }
    return { ok: true };
  } catch (error) {
    console.error("approveSubmissionAction failed:", error);
    return { ok: false };
  }
}

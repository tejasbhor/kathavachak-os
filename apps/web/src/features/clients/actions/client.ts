"use server";

import { auth, canManageClients } from "@KathavachakOS/auth";
import { db } from "@KathavachakOS/db";
import { auditLog, client, clientContact, onboardingSessionsTable } from "@KathavachakOS/db/schema/index";
import { and, eq, isNull, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { ensureActiveWorkspace } from "../../workspace/services/workspace";
import crypto from "crypto";

// Helper to get active session on server side
async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

// Resolve active workspace ID
async function getActiveWorkspaceId() {
  const session = await getSession();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const workspaceRecord = await ensureActiveWorkspace(session.user.id, session.user.name);
  return workspaceRecord.id;
}

// 1. Fetch all active clients in the workspace
export async function getClientsAction() {
  try {
    const workspaceId = await getActiveWorkspaceId();
    const results = await db
      .select({
        client: client,
        inviteToken: onboardingSessionsTable.inviteToken,
        onboardingStatus: onboardingSessionsTable.status,
      })
      .from(client)
      .leftJoin(onboardingSessionsTable, eq(client.id, onboardingSessionsTable.clientId))
      .where(and(eq(client.workspaceId, workspaceId), isNull(client.deletedAt)))
      .orderBy(desc(client.createdAt));

    return results.map((r) => ({
      ...r.client,
      inviteToken: r.inviteToken || null,
      onboardingStatus: r.onboardingStatus || null,
    }));
  } catch (error) {
    console.error("getClientsAction failed:", error);
    throw error;
  }
}

// 2. Fetch a single client details by ID
export async function getClientByIdAction(id: string) {
  try {
    const workspaceId = await getActiveWorkspaceId();
    const result = await db.query.client.findFirst({
      where: and(eq(client.id, id), eq(client.workspaceId, workspaceId), isNull(client.deletedAt)),
      with: {
        contacts: {
          where: isNull(clientContact.deletedAt),
        },
      },
    });
    if (!result) return null;

    // Fetch onboarding session
    const [session] = await db
      .select()
      .from(onboardingSessionsTable)
      .where(eq(onboardingSessionsTable.clientId, id))
      .limit(1);

    return {
      ...result,
      onboardingSession: session || null,
    };
  } catch (error) {
    console.error("getClientByIdAction failed:", error);
    throw error;
  }
}

// 3. Create a new client profile
export async function createClientAction(data: {
  companyName: string;
  founderName: string;
  email: string;
  packageName: string;
  slug: string;
  status?: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
}) {
  try {
    const workspaceId = await getActiveWorkspaceId();
    const session = await getSession();

    if (!session?.user || !canManageClients(session.user.role)) {
      throw new Error("Unauthorized: Insufficient privileges.");
    }

    // Auto-generate clean slug if not specified or raw
    const rawSlug = data.slug.trim() || data.founderName.trim() || data.companyName.trim();
    const cleanSlug = rawSlug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const [newClient] = await db
      .insert(client)
      .values({
        workspaceId,
        companyName: data.companyName,
        founderName: data.founderName,
        email: data.email,
        packageName: data.packageName,
        slug: cleanSlug,
        status: data.status || "LEAD",
        brandConfig: {},
        metadata: {},
        createdBy: session.user.id,
        updatedBy: session.user.id,
      })
      .returning();

    // Generate onboarding session with invite token (expires in 14 days)
    const token = crypto.randomUUID();
    const tokenExpiresAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days
    await db.insert(onboardingSessionsTable).values({
      clientId: newClient.id,
      inviteToken: token,
      status: "pending",
      clientName: data.founderName,
      clientEmail: data.email,
      tokenExpiresAt,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Record audit log entry
    await db.insert(auditLog).values({
      workspaceId,
      userId: session.user.id,
      action: "CREATE",
      entity: "CLIENT",
      entityId: newClient.id,
      afterSnapshot: newClient,
    });

    revalidatePath("/clients");
    return { success: true, client: newClient };
  } catch (error) {
    console.error("createClientAction failed:", error);
    const message = error instanceof Error ? error.message : "Failed to create client";
    return { success: false, error: message };
  }
}

// 4. Update an existing client profile
export async function updateClientAction(
  id: string,
  data: {
    companyName?: string;
    founderName?: string;
    slug?: string;
    status?: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  },
) {
  try {
    const workspaceId = await getActiveWorkspaceId();
    const session = await getSession();

    if (!session?.user || !canManageClients(session.user.role)) {
      throw new Error("Unauthorized: Insufficient privileges.");
    }

    // Fetch existing client info for audit diffing
    const existingClient = await db.query.client.findFirst({
      where: and(eq(client.id, id), eq(client.workspaceId, workspaceId)),
    });

    if (!existingClient) {
      throw new Error("Client not found.");
    }

    const valuesToUpdate: Partial<typeof client.$inferInsert> = {
      updatedBy: session.user.id,
      updatedAt: new Date(),
    };

    if (data.companyName !== undefined) valuesToUpdate.companyName = data.companyName;
    if (data.founderName !== undefined) valuesToUpdate.founderName = data.founderName;
    if (data.status !== undefined) {
      valuesToUpdate.status = data.status;
      if (data.status === "ACTIVE") {
        valuesToUpdate.becameClientAt = new Date();
      } else if (data.status === "CHURNED") {
        valuesToUpdate.churnedAt = new Date();
      }
    }
    if (data.slug !== undefined) {
      valuesToUpdate.slug = data.slug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    const [updatedClient] = await db
      .update(client)
      .set(valuesToUpdate)
      .where(and(eq(client.id, id), eq(client.workspaceId, workspaceId)))
      .returning();

    // Record audit log entry
    await db.insert(auditLog).values({
      workspaceId,
      userId: session.user.id,
      action: "UPDATE",
      entity: "CLIENT",
      entityId: id,
      beforeSnapshot: existingClient,
      afterSnapshot: updatedClient,
    });

    revalidatePath("/clients");
    revalidatePath(`/clients/${id}`);
    return { success: true, client: updatedClient };
  } catch (error) {
    console.error("updateClientAction failed:", error);
    const message = error instanceof Error ? error.message : "Failed to update client";
    return { success: false, error: message };
  }
}

// 5. Soft-delete a client profile
export async function deleteClientAction(id: string) {
  try {
    const workspaceId = await getActiveWorkspaceId();
    const session = await getSession();

    if (!session?.user || !canManageClients(session.user.role)) {
      throw new Error("Unauthorized: Insufficient privileges.");
    }

    // Fetch existing client info for audit diffing
    const existingClient = await db.query.client.findFirst({
      where: and(eq(client.id, id), eq(client.workspaceId, workspaceId)),
    });

    if (!existingClient) {
      throw new Error("Client not found.");
    }

    await db
      .update(client)
      .set({
        deletedAt: new Date(),
        deletedBy: session.user.id,
        updatedAt: new Date(),
      })
      .where(and(eq(client.id, id), eq(client.workspaceId, workspaceId)));

    // Record audit log entry
    await db.insert(auditLog).values({
      workspaceId,
      userId: session.user.id,
      action: "DELETE",
      entity: "CLIENT",
      entityId: id,
      beforeSnapshot: existingClient,
    });

    revalidatePath("/clients");
    return { success: true };
  } catch (error) {
    console.error("deleteClientAction failed:", error);
    const message = error instanceof Error ? error.message : "Failed to delete client";
    return { success: false, error: message };
  }
}

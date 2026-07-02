"use server";

import { db } from "@KathavachakOS/db";
import { client, onboardingSessionsTable } from "@KathavachakOS/db/schema/index";
import { and, count, eq, isNull } from "drizzle-orm";
import { ensureActiveWorkspace } from "@/features/workspace/services/workspace";
import { auth, canViewDashboard } from "@KathavachakOS/auth";
import { headers } from "next/headers";

async function getActiveWorkspaceId() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  if (!canViewDashboard(session.user.role)) {
    throw new Error("Forbidden: Insufficient privileges.");
  }
  const workspaceRecord = await ensureActiveWorkspace(session.user.id, session.user.name);
  return workspaceRecord.id;
}

export async function getDashboardStatsAction() {
  try {
    const workspaceId = await getActiveWorkspaceId();

    // 1. Total Clients
    const [clientsCount] = await db
      .select({ val: count() })
      .from(client)
      .where(and(eq(client.workspaceId, workspaceId), isNull(client.deletedAt)));

    // 2. Submissions (submitted status)
    const [submissionsCount] = await db
      .select({ val: count() })
      .from(onboardingSessionsTable)
      .innerJoin(client, eq(onboardingSessionsTable.clientId, client.id))
      .where(
        and(
          eq(client.workspaceId, workspaceId),
          isNull(client.deletedAt),
          eq(onboardingSessionsTable.status, "submitted")
        )
      );

    // 3. Completed (approved status)
    const [completedCount] = await db
      .select({ val: count() })
      .from(onboardingSessionsTable)
      .innerJoin(client, eq(onboardingSessionsTable.clientId, client.id))
      .where(
        and(
          eq(client.workspaceId, workspaceId),
          isNull(client.deletedAt),
          eq(onboardingSessionsTable.status, "approved")
        )
      );

    // 4. Pending (pending or draft status)
    const [pendingCount] = await db
      .select({ val: count() })
      .from(onboardingSessionsTable)
      .innerJoin(client, eq(onboardingSessionsTable.clientId, client.id))
      .where(
        and(
          eq(client.workspaceId, workspaceId),
          isNull(client.deletedAt),
          and(
            eq(onboardingSessionsTable.status, "pending")
          )
        )
      );

    return {
      clients: clientsCount?.val || 0,
      submissions: submissionsCount?.val || 0,
      completed: completedCount?.val || 0,
      pending: pendingCount?.val || 0,
    };
  } catch (error) {
    console.error("getDashboardStatsAction failed:", error);
    return {
      clients: 0,
      submissions: 0,
      completed: 0,
      pending: 0,
    };
  }
}

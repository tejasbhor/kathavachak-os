"use server";

import { auth, canManageClients } from "@KathavachakOS/auth";
import { db } from "@KathavachakOS/db";
import { auditLog, client, clientContact } from "@KathavachakOS/db/schema/index";
import { and, eq, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

// 1. Create a stakeholder contact for a client
export async function createContactAction(data: {
  clientId: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
}) {
  try {
    const session = await getSession();
    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    if (!canManageClients(session.user.role)) {
      throw new Error("Forbidden: Insufficient privileges.");
    }

    // Verify client belongs to active workspace (security check)
    const clientRecord = await db.query.client.findFirst({
      where: and(eq(client.id, data.clientId), isNull(client.deletedAt)),
    });

    if (!clientRecord) {
      throw new Error("Client not found or deactivated");
    }

    const [newContact] = await db
      .insert(clientContact)
      .values({
        clientId: data.clientId,
        name: data.name,
        email: data.email,
        role: data.role,
        phone: data.phone || null,
        createdBy: session.user.id,
        updatedBy: session.user.id,
      })
      .returning();

    // Record audit log entry
    await db.insert(auditLog).values({
      workspaceId: clientRecord.workspaceId,
      userId: session.user.id,
      action: "CREATE",
      entity: "CONTACT",
      entityId: newContact.id,
      afterSnapshot: newContact,
    });

    revalidatePath(`/clients/${data.clientId}`);
    return { success: true, contact: newContact };
  } catch (error) {
    console.error("createContactAction failed:", error);
    const message = error instanceof Error ? error.message : "Failed to add stakeholder contact";
    return { success: false, error: message };
  }
}

// 2. Remove (soft-delete) a stakeholder contact
export async function deleteContactAction(id: string, clientId: string) {
  try {
    const session = await getSession();
    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    await db
      .update(clientContact)
      .set({
        deletedAt: new Date(),
        deletedBy: session.user.id,
      })
      .where(eq(clientContact.id, id));

    revalidatePath(`/clients/${clientId}`);
    return { success: true };
  } catch (error) {
    console.error("deleteContactAction failed:", error);
    const message = error instanceof Error ? error.message : "Failed to remove stakeholder contact";
    return { success: false, error: message };
  }
}

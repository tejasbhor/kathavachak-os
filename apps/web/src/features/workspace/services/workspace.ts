import { db } from "@KathavachakOS/db";
import { workspace, workspaceMember } from "@KathavachakOS/db/schema/index";
import { eq } from "drizzle-orm";

export async function ensureActiveWorkspace(userId: string, userName?: string) {
  // 1. Query workspace member record
  const memberRecord = await db.query.workspaceMember.findFirst({
    where: eq(workspaceMember.userId, userId),
    with: {
      workspace: true,
    },
  });

  if (memberRecord?.workspace) {
    return memberRecord.workspace;
  }

  // 2. Fallback: Create workspace if none exists
  const defaultWorkspaceName = userName ? `${userName}'s Workspace` : "My Workspace";
  const defaultWorkspaceSlug = (userName ? userName : "workspace")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const [newWorkspace] = await db
    .insert(workspace)
    .values({
      name: defaultWorkspaceName,
      slug: defaultWorkspaceSlug,
      brandConfig: {},
    })
    .returning();

  if (!newWorkspace) {
    throw new Error("Failed to initialize default workspace");
  }

  // 3. Link user as owner
  await db.insert(workspaceMember).values({
    workspaceId: newWorkspace.id,
    userId,
    role: "owner",
  });

  return newWorkspace;
}

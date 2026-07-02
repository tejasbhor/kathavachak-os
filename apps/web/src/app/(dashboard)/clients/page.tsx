import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ClientList, getClientsAction } from "@/features/clients";
import { PageContainer } from "@/features/shell";

export const dynamic = "force-dynamic";

export default async function ClientsPage() {
  const clientsData = await getClientsAction();

  const serializedClients = clientsData.map((c) => ({
    id: c.id,
    companyName: c.companyName,
    founderName: c.founderName,
    email: c.email,
    packageName: c.packageName,
    slug: c.slug,
    status: c.status,
    inviteToken: c.inviteToken,
    onboardingStatus: c.onboardingStatus,
    createdAt: new Date(c.createdAt),
  }));

  return (
    <PageContainer
      title="Clients"
      variant="full"
      actions={
        <Link href="/clients/new">
          <Button variant="default" size="sm" type="button" className="cursor-pointer gap-2">
            <Plus className="h-4 w-4" />
            <span>New Client</span>
          </Button>
        </Link>
      }
    >
      <ClientList initialClients={serializedClients} />
    </PageContainer>
  );
}

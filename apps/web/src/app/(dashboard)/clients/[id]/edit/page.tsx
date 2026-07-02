import { notFound } from "next/navigation";
import { getClientByIdAction } from "@/features/clients";
import { PageContainer } from "@/features/shell";
import EditClientForm from "./EditClientForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditClientPage({ params }: PageProps) {
  const { id } = await params;
  const clientData = await getClientByIdAction(id);

  if (!clientData) {
    notFound();
  }

  const serializedClient = {
    id: clientData.id,
    companyName: clientData.companyName,
    founderName: clientData.founderName,
    slug: clientData.slug,
    status: clientData.status,
  };

  return (
    <PageContainer
      title="Edit Client Workspace"
      variant="compact"
    >
      <EditClientForm clientData={serializedClient} />
    </PageContainer>
  );
}

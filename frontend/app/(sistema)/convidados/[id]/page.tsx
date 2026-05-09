import GuestDetailsCard from "@/components/GuestDetailsCard";
import { getGuestsById } from "@/lib/guests-utils";
import { notFound } from "next/navigation";

type GuestDetailsPageProps = {

  params: Promise<{
    id: string;
  }>

}

export default async function GuestDetailsPage({ params }: GuestDetailsPageProps) {

  const { id } = await params;
  const guest = getGuestsById(id);

  if (!guest) {

    notFound();

  }

  return (

    <div className="flex flex-1 flex-col gap-6 ">

      <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Detalhes do convidado
      </h1>
      <p className="text-sm font-medium text-gray-600">
        Visualize as informações completas do convidado selecionado.
      </p>
    </div>

      <GuestDetailsCard guest={guest} />
    </div>

  )

}
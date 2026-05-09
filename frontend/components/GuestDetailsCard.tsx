import { Guest } from "@/db/data";
import StatusBadge from "./StatusBadge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "./ui/card";

type GuestDetailsProps = {

  guest: Guest;

}

export default function GuestDetailsCard({
  guest
}: GuestDetailsProps) {

  return (
    <Card className="w-full max-w-xl">

      <CardHeader>
        <CardTitle>{guest.nome} {guest.sobrenome}</CardTitle>
        <div className="mt-2">
          <StatusBadge status={guest.status} />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <span>ID</span>
          <span>{guest.id}</span>
        </div>

        <div className="flex justify-between">
          <span>CPF</span>
          <span>{guest.cpf}</span>
        </div>

        <div className="flex justify-between">
          <span>Email</span>
          <span>{guest.email}</span>
        </div>

        <div className="flex justify-between">
          <span>Telefone</span>
          <span>{guest.telefone}</span>
        </div>

        <div className="flex justify-between">
          <span>Mesa</span>
          <span>{guest.mesa}</span>
        </div>
      </CardContent>

    </Card>
  )

}
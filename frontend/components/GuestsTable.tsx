import Link from "next/link";
import { Guest } from "@/db/data";
import { Eye } from "lucide-react";
import StatusBadge from "./StatusBadge";
import {

  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,

} from "@/components/ui/table";

type GuestTableProps = {

  guests: Guest[];

}

export default function GuestTable({ guests }: GuestTableProps) {

  return (
    <div className="w-full overflow-hidden bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="overflow-x-auto">
        <Table className="min-w: 650px">

          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>CPF</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {guests.map((guest) => (
              <TableRow key={guest.id}>
                <TableCell>{guest.id}</TableCell>
                <TableCell>{guest.nome}</TableCell>
                <TableCell>{guest.cpf}</TableCell>
                <TableCell>
                  <StatusBadge status={guest.status} />
                </TableCell>
                <TableCell>
                  <Link className="inline-flex rounded-md items-center p-1 hover:bg-gray-200 hover:text-gray-900" href={`/convidados/${guest.id}`} >
                    <Eye size="18" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>

        </Table>
      </div>
    </div>
  )

}
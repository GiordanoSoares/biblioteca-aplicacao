"use client";

import { useState } from "react";
import { searchGuests } from "@/lib/guests-utils";
import { Guest } from "@/db/data";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import StatusBadge from "@/components/StatusBadge";

export default function RecepcaoPage() {
  const [search, setSearch] = useState("");
  const [guests, setGuests] = useState<Guest[]>(searchGuests(""));

  async function handleConfirmGuest(guest: Guest) {
    const result = await Swal.fire({
      title: "Confirmar presença?",
      text: `${guest.nome} ${guest.sobrenome} — Mesa ${guest.mesa}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sim, confirmar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#16a34a",
    });

    if (result.isConfirmed) {
      toast.success(
        `Presença de ${guest.nome} ${guest.sobrenome} confirmada!`
      );
    }
  }

  function handleSearch(value: string) {
    setSearch(value);
    setGuests(searchGuests(value));
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Recepção</h1>
        <p className="text-sm font-medium text-gray-600">
          Busque convidados por nome ou CPF e confirme a presença.
        </p>
      </div>

      <Input
        type="text"
        placeholder="Buscar por nome ou CPF"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        className="max-w-xl"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {guests.map((guest) => (
          <Card key={guest.id}>
            <CardHeader>
              <CardTitle className="text-lg">
                {guest.nome} {guest.sobrenome}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-sm">
                <p className="text-sm font-medium text-gray-600">CPF: {guest.cpf}</p>
                <p className="text-sm font-medium text-gray-600">Mesa {guest.mesa}</p>
                <StatusBadge status={guest.status} />
              </div>

              <Button
                onClick={() => handleConfirmGuest(guest)}
                className="cursor-pointer w-full bg-green-600 text-white hover:bg-green-700"
              >
                Confirmar presença
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
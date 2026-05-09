"use client";

import GuestTable from "@/components/GuestsTable";
import { guests as guestsData, Guest } from "@/db/data";
import { useEffect, useState } from "react";

export default function ConvidadosPage() {

  const [isLoading, setIsLoading] = useState(true);
  const [guests, setGuests] = useState<Guest[]>([]);

  useEffect(() => {

    const timer = setTimeout(() => {

      setIsLoading(false);
      setGuests(guestsData);

    }, 800)

    return () => clearTimeout(timer);

  }, [])

  return (

    <div className="flex flex-1 flex-col gap-6 ">

      <div>
        <h1 className="text-3xl text-gray-900 font-bold">Lista de convidados</h1>
        <p className="text-sm text-gray-600 font-medium">Visualize todos os convidados cadastrados no evento.</p>
      </div>

      {isLoading ? (

        <div>
          <p>Carregando convidados...</p>
        </div>
      )
        : (<GuestTable guests={guests} />)}

    </div>


  )

}
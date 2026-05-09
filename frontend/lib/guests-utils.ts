import { guests, Guest } from "@/db/data";

export function getTotalGuests(): number {

  return guests.length;

}

export function getConfirmedGuests(): number {

  return guests.filter((guest) => guest.status === "Confirmado").length;

}

export function getPendingGuests(): number {

  return guests.filter((guest) => guest.status === "Pendente").length;

}

export function getAttendancePercentage(): number {

  const total = getTotalGuests();
  const confirmados = getConfirmedGuests();

  if (total === 0) {

    return 0;

  }

  return Math.round((confirmados / total) * 100);

}

export function getGuestsById(id: string): Guest | undefined {

  return guests.find((guest) => guest.id === id);

}

export function searchGuests(search: string): Guest[] {

  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {

    return guests;

  }

  return guests.filter((guest) => {

    const fullName = `${guest.nome} ${guest.sobrenome}`.toLocaleLowerCase();
    const cpf = guest.cpf.toLowerCase();

    return (
      fullName.includes(normalizedSearch) ||
      cpf.includes(normalizedSearch)
    );

  });

};
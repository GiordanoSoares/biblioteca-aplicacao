import { Badge } from "./ui/badge";
import { StatusGuest } from "@/db/data";

type StatusBadgeProps = {

  status: StatusGuest;

}

export default function ({ status }: StatusBadgeProps) {

  const isConfirmed = status === "Confirmado";

  return (
    <Badge className={`inline-flex rounded-full ${isConfirmed
      ? "bg-green-100 text-green-900"
      : "bg-yellow-100 text-yellow-900"}`}>
      {status}
    </Badge>
  )

}
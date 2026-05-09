import SummaryCard from "@/components/SummaryCard";
import GuestsChart from "@/components/GuestsChart";

import {
  getAttendancePercentage,
  getConfirmedGuests,
  getPendingGuests,
  getTotalGuests,
} from "@/lib/guests-utils";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {

  const totalGuests = getTotalGuests();
  const confirmedGuests = getConfirmedGuests();
  const pendingGuests = getPendingGuests();
  const attendancePercentage = getAttendancePercentage();

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-gray-900 font-bold text-3xl">Dashboard do evento</h1>
        <p className="text-gray-600 font-semibold text-sm">Resumo geral da presença de convidados.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Total de convidados" value={totalGuests} />
        <SummaryCard title="Confirmados" value={confirmedGuests} />

        <SummaryCard title="Pendentes" value={pendingGuests} />

        <SummaryCard title="Comparecimento" value={`${attendancePercentage}%`} />

      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumo de presença</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="h-80 w-full">
            <GuestsChart
              confirmed={confirmedGuests}
              pending={pendingGuests}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

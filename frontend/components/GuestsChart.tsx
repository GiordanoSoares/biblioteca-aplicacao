"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"

type GuestsChartProps = {

  confirmed: number;
  pending: number;

}

const COLORS = ["#16a34a", "#f59e0b"];

export default function GuestsCharts({ confirmed, pending }: GuestsChartProps) {

  const data = [
    { name: "Confirmados", value: confirmed },
    { name: "Pendentes", value: pending }
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cy="50%" cx="50%" outerRadius={110} label>
          {data.map((entry, index) => (

            <Cell key={entry.name} fill={COLORS[index]} ></Cell>

          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )

}
"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

type LoansChartProps = {
  active: number;
  finalized: number;
};

const COLORS = ["#16a34a", "#ffae00"];

export default function LoansChart({ active, finalized }: LoansChartProps) {
  const data = [
    { name: "Ativas", value: active },
    { name: "Finalizadas", value: finalized },
  ];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cy="50%"
          cx="50%"
          outerRadius={110}
          label
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}
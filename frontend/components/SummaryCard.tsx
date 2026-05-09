import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type SummaryCardProps = {

  title: string;
  value: number | string;

};

export default function SummaryCard({title, value}: SummaryCardProps) {

  return(
    <Card>

      <CardHeader>

        <CardTitle>
          {title}
        </CardTitle>

      </CardHeader>

      <CardContent>

        <p>{value}</p>

      </CardContent>

    </Card>
  )

}
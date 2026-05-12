import { Book } from "@/types/book";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

type BookDetailsCardProps = {
  book: Book;
};

export default function BookDetailsCard({
  book
}: BookDetailsCardProps) {

  return (
    <Card className="w-full max-w-xl">

      <CardHeader>
        <CardTitle>{book.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <span className="font-bold text-gray-900" >ID</span>
          <span>{book.id}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-900" >Autor</span>
          <span>{book.author}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-900" >Categoria</span>
          <span>{book.category.name}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-900" >Exemplares</span>
          <span>{book.copies}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-900" >Preço</span>
          <span>R$ {book.price}</span>
        </div>

        {book.description && (
          <div className="mt-4 flex flex-col gap-1">
            <span className="font-bold text-gray-900">Descrição</span>
            <p>{book.description}</p>
          </div>
        )}
      </CardContent>

    </Card>
  )

}
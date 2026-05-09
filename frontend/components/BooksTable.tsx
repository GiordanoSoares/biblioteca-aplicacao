import Link from "next/link";
import { Eye } from "lucide-react";
import { Book } from "@/types/book";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

type BooksTableProps = {
  books: Book[];
}

export default function BooksTable({ books }: BooksTableProps) {

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table className="min-w-[750px]">

          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Autor</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Exemplares</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {books.map((book) => (
              <TableRow key={book.id}>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>{book.category.name}</TableCell>
                <TableCell>{book.copies}</TableCell>
                <TableCell>{`R$ ${book.price}`}</TableCell>
                <TableCell>
                  <Link className="inline-flex items-center rounded-md p-1 hover:bg-gray-200 hover:text-gray-50" href={`/livros/${book.id}`}>
                    <Eye size={18} />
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
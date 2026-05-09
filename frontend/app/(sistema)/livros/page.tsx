"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Book } from "@/types/book";
import BooksTable from "@/components/BooksTable";

export default function LivrosPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await api.get("/books");

        setBooks(response.data);
      } catch (error) {
        console.log("Erro ao buscar livros:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadBooks();
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Lista de livros</h1>
        <p className="text-sm font-medium text-gray-600">
          Visualize todos os livros cadastrados na biblioteca.
        </p>
      </div>

      {isLoading ? (
        <div>
          <p>Carregando livros...</p>
        </div>
      ) : books.length === 0 ? (
        <div className="rounded-xl border p-6">
          <p className="text-sm text-gray-600">
            Nenhum livro cadastrado ainda.
          </p>
        </div>
      ) : (
        <BooksTable books={books} />
      )}
    </div>
  );
}
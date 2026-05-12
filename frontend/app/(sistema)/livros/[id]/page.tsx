"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/axios";
import { Book } from "@/types/book";
import BookDetailsCard from "@/components/BookDetailsCard";

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>();

  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    async function loadBook() {
      try {
        const response = await api.get(`/books/${params.id}`);

        setBook(response.data);
      } catch (error) {
        console.log("Erro ao buscar livro:", error);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    }

    loadBook();
  }, [params.id]);

  if (isLoading) {
    return <p>Carregando livro...</p>;
  }

  if (hasError || !book) {
    return (
      <div className="flex flex-1 flex-col gap-2">
        <h1 className="text-3xl font-bold text-gray-900">
          Livro não encontrado
        </h1>
        <p className="text-sm font-medium text-gray-600">
          Não foi possível encontrar as informações deste livro.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Detalhes do livro
        </h1>
        <p className="text-sm font-medium text-gray-600">
          Visualize as informações completas do livro selecionado.
        </p>
      </div>

      <BookDetailsCard book={book} />
    </div>
  );
}
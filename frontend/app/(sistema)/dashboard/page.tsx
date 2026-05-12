"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import SummaryCard from "@/components/SummaryCard";
import LoansChart from "@/components/LoansChart";
import { Category } from "@/types/category";
import { Book } from "@/types/book";
import { Loan } from "@/types/loan";
import toast from "react-hot-toast";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [booksResponse, categoriesResponse, loansResponse] =
          await Promise.all([
            api.get("/books"),
            api.get("/categories"),
            api.get("/loans"),
          ]);

        setBooks(booksResponse.data);
        setCategories(categoriesResponse.data);
        setLoans(loansResponse.data);
      } catch (error) {
        console.log("Erro ao carregar dashboard:", error);
        toast.error("Erro ao carregar dashboard.");
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const totalBooks = books.length;
  const totalCategories = categories.length;
  const totalLoans = loans.length;
  const activeLoans = loans.filter((loan) => loan.isActive).length;
  const finalizedLoans = loans.filter((loan) => !loan.isActive).length;

  if (isLoading) {
    return <p>Carregando dashboard...</p>;
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard da biblioteca
        </h1>
        <p className="text-sm font-semibold text-gray-600">
          Resumo geral da coleção e das reservas.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <SummaryCard title="Total de livros" value={totalBooks} />
        <SummaryCard title="Categorias" value={totalCategories} />
        <SummaryCard title="Reservas" value={totalLoans} />
        <SummaryCard title="Ativas" value={activeLoans} />
        <SummaryCard title="Finalizadas" value={finalizedLoans} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumo de reservas</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="h-80 w-full">
            <LoansChart active={activeLoans} finalized={finalizedLoans} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
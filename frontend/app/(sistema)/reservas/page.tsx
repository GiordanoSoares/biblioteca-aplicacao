"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { searchLoans } from "@/lib/loan-utils";
import { Loan } from "@/types/loan";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function formatDate(date: string | null) {
  if (!date) {
    return "-";
  }

  return new Date(date).toLocaleDateString("pt-BR");
}

export default function ReservasPage() {
  const [search, setSearch] = useState("");
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filteredLoans = searchLoans(loans, search);

  useEffect(() => {
    async function loadLoans() {
      try {
        const response = await api.get("/loans");
        setLoans(response.data);
      } catch (error) {
        console.log("Erro ao buscar reservas:", error);
        toast.error("Erro ao carregar reservas.");
      } finally {
        setIsLoading(false);
      }
    }

    loadLoans();
  }, []);

  // Retornar empréstimo
  async function handleReturnLoan(loan: Loan) {

    const result = await Swal.fire({
      title: "Devolver livro?",
      text: `Deseja realizar a devolução do livro "${loan.book.title}"?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sim, devolver",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#16a34a"
    })

    if (!result.isConfirmed) {

      return;

    }

    try {
      await api.put(`/loans/${loan.id}/return`);

      setLoans((currentLoans) =>
        currentLoans.map((currentLoan) =>
          currentLoan.id === loan.id
            ? {
              ...currentLoan,
              isActive: false,
              returnedAt: new Date().toISOString(),
            }
            : currentLoan
        )
      );

      toast.success("Devolução finalizada com sucesso!");
    } catch (error) {
      console.log("Erro ao finalizar devolução:", error);
      toast.error("Erro ao finalizar devolução.");
    }
  }

  // Gerar pdf
  function handleGeneratePdf() {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Histórico de Reservas", 14, 18);

    autoTable(doc, {
      startY: 28,
      head: [["Livro", "Usuário", "Categoria", "Início", "Prevista", "Devolvido", "Status"]],
      body: filteredLoans.map((loan) => [
        loan.book.title,
        loan.user.name,
        loan.book.category.name,
        formatDate(loan.startDate),
        formatDate(loan.endDate),
        formatDate(loan.returnedAt),
        loan.isActive ? "Ativo" : "Finalizado",
      ]),
    });

    doc.save("historico-reservas.pdf");
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reservas</h1>
        <p className="text-sm font-medium text-gray-600">
          Busque e visualize as reservas da biblioteca.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Input
          type="text"
          placeholder="Buscar reservas"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="max-w-xl"
        />

        <Button
          type="button"
          onClick={handleGeneratePdf}
          className="w-full cursor-pointer md:w-fit"
        >
          Gerar PDF
        </Button>
      </div>

      {isLoading ? (
        <p>Carregando reservas...</p>
      ) : filteredLoans.length === 0 ? (
        <div className="rounded-xl border p-6">
          <p className="text-sm text-gray-600">
            Nenhuma reserva encontrada.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredLoans.map((loan) => (
            <Card key={loan.id}>
              <CardHeader>
                <CardTitle className="text-lg">
                  {loan.book.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 text-sm">
                  <p className="font-medium text-gray-600">
                    Usuário: {loan.user.name}
                  </p>

                  <p className="font-medium text-gray-600">
                    E-mail: {loan.user.email}
                  </p>

                  <p className="font-medium text-gray-600">
                    Categoria: {loan.book.category.name}
                  </p>

                  <p className="font-medium text-gray-600">
                    Início: {formatDate(loan.startDate)}
                  </p>

                  <p className="font-medium text-gray-600">
                    Devolução prevista: {formatDate(loan.endDate)}
                  </p>

                  <p className="font-medium text-gray-600">
                    Devolvido em: {formatDate(loan.returnedAt)}
                  </p>

                  <span
                    className={`inline-flex w-fit rounded-full px-2 py-1 text-xs font-medium ${loan.isActive
                      ? "bg-green-100 text-green-900"
                      : "bg-gray-100 text-gray-900"
                      }`}
                  >
                    {loan.isActive ? "Ativo" : "Finalizado"}
                  </span>
                </div>

                {loan.isActive && (
                  <Button
                    onClick={() => handleReturnLoan(loan)}
                    className="w-full cursor-pointer bg-green-600 text-white hover:bg-green-700"
                  >
                    Finalizar devolução
                  </Button>
                )}

              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
};
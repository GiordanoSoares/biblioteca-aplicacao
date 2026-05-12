"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreateCategoryPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ---------- Por enquanto é possível criar categorias com o mesmo nome ----------

  async function handleCreateCategory() {
    if (!name.trim()) {
      toast.error("Informe o nome da categoria.");
      return;
    }

    try {
      setIsSubmitting(true);

      await api.post("/categories", {
        name,
      });

      toast.success("Categoria criada com sucesso!");
      router.push("/categorias");
    } catch (error) {
      console.log("Erro ao criar categoria:", error);
      toast.error("Erro ao criar categoria.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Nova categoria</h1>
        <p className="text-sm font-medium text-gray-600">
          Cadastre uma nova categoria para os livros da biblioteca.
        </p>
      </div>

      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Cadastrar categoria</CardTitle>
          <CardDescription>
            Preencha o nome da categoria.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              handleCreateCategory();
            }}
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                Nome
              </label>

              <Input
                id="name"
                type="text"
                placeholder="Ex: Categoria"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button className="cursor-pointer " type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : "Criar categoria"}
              </Button>

              <Button
                className="cursor-pointer"
                type="button"
                variant="outline"
                onClick={() => router.push("/categorias")}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
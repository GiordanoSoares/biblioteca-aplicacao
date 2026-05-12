"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/axios";
import toast from "react-hot-toast";

import { Category } from "@/types/category";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadCategory() {
      try {
        const response = await api.get(`/categories/${params.id}`);

        setCategory(response.data);
        setName(response.data.name);
      } catch (error) {
        console.log("Erro ao carregar categoria:", error);
        toast.error("Erro ao carregar categoria.");
      } finally {
        setIsLoading(false);
      }
    }

    loadCategory();
  }, [params.id]);

  async function handleUpdateCategory() {
    if (!name.trim()) {
      toast.error("Informe o nome da categoria.");
      return;
    }

    try {
      setIsSubmitting(true);

      await api.put(`/categories/${params.id}`, {
        name,
      });

      toast.success("Categoria atualizada com sucesso!");
      router.push("/categorias");
    } catch (error) {
      console.log("Erro ao atualizar categoria:", error);
      toast.error("Erro ao atualizar categoria.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <p>Carregando categoria...</p>;
  }

  if (!category) {
    return <p>Categoria não encontrada.</p>;
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Editar categoria</h1>
        <p className="text-sm font-medium text-gray-600">
          Atualize as informações da categoria selecionada.
        </p>
      </div>

      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>{category.name}</CardTitle>
          <CardDescription>
            Altere o nome da categoria.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              handleUpdateCategory();
            }}
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                Nome
              </label>

              <Input
                id="name"
                type="text"
                placeholder="Ex: Tecnologia"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button className="cursor-pointer" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : "Salvar alterações"}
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
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";

import { Category } from "@/types/category";
import { searchCategories } from "@/lib/categories-utils";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filteredCategories = searchCategories(categories, search);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await api.get("/categories");
        setCategories(response.data);
      } catch (error) {
        console.log("Erro ao caregar categoria:", error);
        toast.error("Erro ao carregar categoria.");
      } finally {
        setIsLoading(false);
      }
    }

    loadCategories();
  }, []);

  // deletar categoria
  async function handleDelete(category: Category) {
    const result = await Swal.fire({
      title: "Excluir categoria?",
      text: `Deseja excluir a categoria "${category.name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await api.delete(`/categories/${category.id}`);

      setCategories((currentCategories) =>
        currentCategories.filter(
          (currentCategory) => currentCategory.id !== category.id
        )
      );

      toast.success("Categoria excluída com sucesso!");
    } catch (error) {
      console.log("Erro ao excluir categoria:", error);
      toast.error("Categorias com livros vinculados não podem ser excluídas.");
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Categorias</h1>
        <p className="text-sm font-medium text-gray-600">
          Visualize todas as categorias cadastradas.
        </p>
      </div>

      <Button className="w-full cursor-pointer md:w-fit">
        <Link href="/categorias/create">
          + Nova categoria
        </Link>
      </Button>

      <Input type="text"
        placeholder="Buscar categorias"
        value={search}
        onChange={((event) => setSearch(event.target.value))}
        className="max-w-xl" />

      {isLoading ? (
        <p>Carregando categorias...</p>
      ) : filteredCategories.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">
              Nenhuma categoria encontrada.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredCategories.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                <CardDescription>Categoria cadastrada</CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <p className="text-sm text-gray-600">ID: {category.id}</p>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Link href={`/categorias/${category.id}/edit`}>
                      <Edit className="inline-flex items-center mr-1" size={16} />
                      Editar
                    </Link>
                  </Button>

                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(category)}
                  >
                    <Trash2 size={16} />
                    Excluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
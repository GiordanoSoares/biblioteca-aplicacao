import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";


const createCategorySchema = z.object({
  name: z.string().min(2, "Categoria precisa ter no mínimo 2 caracteres")
});

const updateCategorySchema = z.object({
  name: z.string().min(2, "Categoria precisa ter no mínimo 2 caracteres")
});

const idParamSchema = z.object({
  id: z.uuid({ error: "ID inválido" })
});

// criar categoria

export async function createCategory(req: Request, res: Response) {

  const body = createCategorySchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  // try catch depois

  const category = await prisma.category.create({
    data: {
      name: body.data.name
    }
  })

  return res.status(201).json(category);

}

// buscar categorias

export async function getCategories(req: Request, res: Response) {

  const categories = await prisma.category.findMany();

  return res.json(categories);

}

// buscar categoria por Id

export async function getCategoryById(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })
  }

  const { id } = params.data;

  // findUnique pq o Id eh unico, fidnMany sempre retorna array
  const category = await prisma.category.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
    }
  })

  if (!category) {
    return res.status(404).json({
      message: "Categoria não encontrada"
    })
  }

  return res.json(category)

}

// atualizar categoria

export async function updateCategory(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const body = updateCategorySchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  const { id } = params.data;

  // buscar se categoria existe
  const categoryExists = await prisma.category.findUnique({
    where: { id }
  })

  if(!categoryExists){

    return res.status(404).json({
      message: "Categoria não encontrada"
    })

  }

  const category = await prisma.category.update({
    where: { id },
    
    data: {

      name: body.data.name

    }

  })

  return res.json(category);

}

// deletar categoria, não pode se tiver livro vinculado

export async function deleteCategory(req:Request, res:Response) {
  
  const params = idParamSchema.safeParse(req.params);

  if(!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const categoryExists = await prisma.category.findUnique({
    where: { id }
  })

  if(!categoryExists){

    return res.status(404).json({
      message: "Categoria não encontrada"
    })

  }

  // condicao
  const bookWithCategory = await prisma.book.findFirst({
    where: {

      categoryId: id

    }
  })

  if(bookWithCategory){

    return res.status(400).json({
      message: "Não é possível remover categoria com livros cadastrados"
    })

  }

  await prisma.category.delete({

    where: { id }

  })

  // operação ok, mas sem res no body
  return res.status(204).send();

}
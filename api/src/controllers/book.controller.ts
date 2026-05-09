import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

const createBookSchema = z.object({
  title: z.string().min(2, "Título precisa ter pelo menos 2 caracteres"),
  description: z.string().optional(),
  author: z.string().min(2, "Autor precisa ter pelo menos 2 caracteres"),
  categoryId: z.uuid({ error: "Categoria inválida" }),
  copies: z.coerce.number().int().min(1, "O livro precisa ter pelo menos 1 exemplar"),
  price: z.coerce.number().min(0, "O preço não pode ser negativo")
})

const updateBookSchema = z.object({
  title: z.string().min(2, "Título precisa ter pelo menos 2 caracteres").optional(),
  description: z.string().optional(),
  author: z.string().min(2, "Autor precisa ter pelo menos 2 caracteres").optional(),
  categoryId: z.uuid({ error: "Categoria inválida" }).optional(),
  copies: z.coerce.number().int().min(1, "O livro precisa ter pelo menos 1 exemplar").optional(),
  price: z.coerce.number().min(0, "O preço não pode ser negativo").optional()
})

const idParamSchema = z.object({
  id: z.uuid({ error: "ID inválido" })
})

// listar livros + categoria inclusa

export async function getBooks(req: Request, res: Response) {

  const books = await prisma.book.findMany({

    include: {

      category: true

    }

  })

  return res.json(books)

}

// criar livros

export async function createBook(req: Request, res: Response) {

  const body = createBookSchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  const categoryExists = await prisma.category.findUnique({
    where: {

      id: body.data.categoryId

    }
  })

  if (!categoryExists) {

    return res.status(404).json({
      message: "Categoria não encontrada"
    })

  }

  const book = await prisma.book.create({
    data: {

      title: body.data.title,
      author: body.data.author,
      categoryId: body.data.categoryId,
      copies: body.data.copies,
      price: body.data.price,
      ...(body.data.description !== undefined && {

        description: body.data.description

      })
    },

    include: {

      category: true

    }

  });

  return res.status(201).json(book);

}

// buscar livro pelo Id

export async function getBookById(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const book = await prisma.book.findUnique({
    where: { id },
    include: {

      category: true

    }
  })

  if (!book) {

    return res.status(404).json({
      message: "Livro não encontrado"
    })

  }

  return res.status(200).json(book);

}

// atualizar livro

export async function updateBook(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const body = updateBookSchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  const bookExists = await prisma.book.findUnique({
    where: { id }
  })

  if (!bookExists) {

    return res.status(404).json({
      message: "Livro não encontrado"
    })

  }

  if (body.data.categoryId !== undefined) {

    const categoryExists = await prisma.category.findUnique({
      where: {

        id: body.data.categoryId

      }
    })

    if (!categoryExists) {

      return res.status(404).json({
        message: "Categoria não encontrada"
      })

    }

  }

  // monta apenas os campos enviados no body para evitar atualizar valores undefined

  const dataToUpdate: {

    title?: string,
    description?: string,
    author?: string,
    categoryId?: string,
    copies?: number,
    price?: number

  } = {};

  if (body.data.title !== undefined) {

    dataToUpdate.title = body.data.title

  }

  if (body.data.description !== undefined) {

    dataToUpdate.description = body.data.description

  }

  if (body.data.author !== undefined) {

    dataToUpdate.author = body.data.author

  }

  if (body.data.categoryId !== undefined) {

    dataToUpdate.categoryId = body.data.categoryId

  }

  if (body.data.copies !== undefined) {

    dataToUpdate.copies = body.data.copies

  }

  if (body.data.price !== undefined) {

    dataToUpdate.price = body.data.price

  }

  const book = await prisma.book.update({
    where: { id },
    data: dataToUpdate,
    include: {

      category: true

    }
  })

  return res.json(book)

}

// deletar livro

export async function deleteBook(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({

      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors

    })

  }

  const { id } = params.data;

  const bookExists = await prisma.book.findUnique({
    where: { id },
  })

  if (!bookExists) {

    return res.status(404).json({

      message: "Livro não encontrado"

    })

  }

  // condicao
  const activeLoan = await prisma.loan.findFirst({
    where: {

      bookId: id,
      isActive: true,

    }
  })

  if (activeLoan) {

    return res.status(400).json({

      message: "Não é possível remover livro com empréstimo ativo"

    })

  }

  await prisma.book.delete({

    where: { id }

  })

  return res.status(204).send();

}
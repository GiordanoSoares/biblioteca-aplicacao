import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

const createLoanSchema = z.object({
  bookId: z.uuid({ error: "ID inválido" }),
})

const idParamSchema = z.object({
  id: z.uuid({ error: "ID inválido" })
})

// listar empréstimos

export async function getLoans(req: Request, res: Response) {

  const loans = await prisma.loan.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true
        }
      },
      book: {
        include: {
          category: true
        }
      }
    }
  })

  return res.json(loans)

}

// criar empréstimo

export async function createLoan(req: Request, res: Response) {

  const body = createLoanSchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  const { bookId } = body.data;
  const userId = (req as any).user.id;

  const userExists = await prisma.user.findUnique({

    where: {
      id: userId
    }

  })

  if (!userExists) {

    return res.status(404).json({
      message: "Usuário não encontrado."
    })

  }

  const bookExists = await prisma.book.findUnique({
    where: {
      id: bookId
    }
  })

  if (!bookExists) {

    return res.status(404).json({
      message: "Livro não encontrado."
    })

  }

  // Verifica se possui 3 empréstimos ativos

  const activeLoansCount = await prisma.loan.count({

    where: {

      userId,
      isActive: true

    }

  })

  if (activeLoansCount >= 3) {

    return res.status(400).json({

      message: "Usuário já possui 3 empréstimos ativos."

    })

  }

  // Verifica quantos exemplares do livro ja estao emprestados

  const activeBookLoansCount = await prisma.loan.count({
    where: {
      bookId,
      isActive: true
    }
  });

  if (activeBookLoansCount >= bookExists.copies) {
    return res.status(400).json({
      message: "Todos os exemplares deste livro estão emprestados.",
      copies: bookExists.copies,
      activeLoans: activeBookLoansCount
    });
  }

  //calculo da data de devolução

  const startDate = new Date();

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 7);

  const loan = await prisma.loan.create({

    data: {

      userId,
      bookId,
      startDate,
      endDate,
      isActive: true

    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true
        }
      },
      book: {
        include: {
          category: true
        }
      }
    }

  })

  return res.status(201).json(loan)

}

// buscar empréstimo pelo Id

export async function getLoanById(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const loan = await prisma.loan.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true
        }
      },
      book: {
        include: {
          category: true
        }
      }
    }
  })

  if (!loan) {

    return res.status(404).json({
      message: "Empréstimo não encontrado"
    })

  }

  return res.json(loan);

}

// devolucao de livro

export async function returnLoan(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const loanExists = await prisma.loan.findUnique({
    where: { id }
  })

  if (!loanExists) {

    return res.status(404).json({
      message: "Empréstimo não encontrado",
    })

  }

  if (!loanExists.isActive) {

    return res.status(400).json({
      message: "Empréstimo já foi finalizado"
    })

  }

  const loan = await prisma.loan.update({

    where: { id },
    data: {
      isActive: false,
      returnedAt: new Date(),
    },
    include: {

      user: {

        select: {
          id: true,
          name: true,
          email: true,
          role: true
        }

      },
      book: {

        include: {
          category: true
        }

      }

    }

  });

  return res.json(loan);

}

// deletar empréstimo

export async function deleteLoan(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {

    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    })

  }

  const { id } = params.data;

  const loansExists = await prisma.loan.findUnique({
    where: { id }
  })

  if (!loansExists) {

    return res.status(404).json({
      message: "Empréstimo não encontrado"
    })

  }

  if (!loansExists.isActive) {

    return res.status(400).json({
      message: "Não é possível remover um empréstimo já finalizado"
    })

  }

  await prisma.loan.delete({
    where: { id }
  })

  return res.status(204).send();

}
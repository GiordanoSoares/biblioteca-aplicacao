import { Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

const createUserSchema = z.object({
  name: z.string().min(3, "Nome precisa ter pelo menos 3 caracteres"),
  email: z.email({ error: "Email inválido" }),
  password: z.string().min(6, "Senha precisa ter pelo menos 6 caracteres"),
  role: z.enum(["admin", "client"])
});

// update tudo optional pra no PUT poder atualizar só uma coisa

const updateUserSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.email({ error: "Email inválido" }).optional(),
  password: z.string().min(6).optional(),
  role: z.enum(["admin", "client"]).optional()
});

// valida o id da rota

const idParamSchema = z.object({
  id: z.uuid({ error: "ID inválido" })
});

// listar usuários

export async function getUsers(req: Request, res: Response) {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  });

  return res.json(users);
}

// buscar o usuário pelo Id, req.params vem da URL

export async function getUserById(req: Request, res: Response) {

  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    });
  }

  const { id } = params.data;

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  });

  if (!user) {
    return res.status(404).json({
      message: "Usuário não encontrado."
    });
  }

  return res.json(user);
}

// criar usuários

export async function createUser(req: Request, res: Response) {
  const body = createUserSchema.safeParse(req.body);

  if (!body.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    });
  }

  const { name, email, password, role } = body.data;

  // hash na senha
  const passwordHash = await bcrypt.hash(password, 8);

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: passwordHash,
        role
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return res.status(201).json(user);
  } catch (error: any) {

    // Prisma lista P2002 como erro de restrição única.
    if (error.code === "P2002") {
      return res.status(400).json({
        message: "Já existe um usuário com esse e-mail"
      });
    }

    return res.status(500).json({
      message: "Erro ao criar usuário"
    });
  }
}

// atualizar usuários

export async function updateUser(req: Request, res: Response) {
  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    });
  }

  const body = updateUserSchema.safeParse(req.body);

  if (!body.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    });
  }

  const { id } = params.data;

  const userExists = await prisma.user.findUnique({
    where: { id }
  });

  if (!userExists) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  const dataToUpdate: {
    name?: string;
    email?: string;
    password?: string;
    role?: "admin" | "client";
  } = {};

  if (body.data.name !== undefined) {
    dataToUpdate.name = body.data.name;
  }

  if (body.data.email !== undefined) {
    dataToUpdate.email = body.data.email;
  }

  if (body.data.role !== undefined) {
    dataToUpdate.role = body.data.role;
  }

  if (body.data.password !== undefined) {
    dataToUpdate.password = await bcrypt.hash(body.data.password, 8);
  }

  try {
    const user = await prisma.user.update({
      where: { id },
      data: dataToUpdate,
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return res.json(user);
  } catch (error: any) {
    if (error.code === "P2002") {
      return res.status(400).json({
        message: "Já existe um usuário com esse e-mail"
      });
    }

    return res.status(500).json({
      message: "Erro ao atualizar usuário"
    });
  }
}

// deletar usuários

export async function deleteUser(req: Request, res: Response) {
  const params = idParamSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID inválido",
      errors: z.flattenError(params.error).fieldErrors
    });
  }

  const { id } = params.data;

  const userExists = await prisma.user.findUnique({
    where: { id }
  });

  if (!userExists) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  const activeLoan = await prisma.loan.findFirst({
    where: {
      userId: id,
      isActive: true
    }
  });

  if (activeLoan) {
    return res.status(400).json({
      message: "Não é possível remover usuário com empréstimo ativo"
    });
  }

  await prisma.user.delete({
    where: { id }
  });

  return res.status(204).send();
}
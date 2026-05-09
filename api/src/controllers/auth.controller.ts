import { Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

const loginSchema = z.object({
  email: z.email({ error: "E-mail inválido" }),
  password: z.string().min(1, "Senha é obrigatória")
})

export async function login(req: Request, res: Response) {

  const body = loginSchema.safeParse(req.body);

  if (!body.success) {

    return res.status(400).json({
      message: "Dados inválidos",
      errors: z.flattenError(body.error).fieldErrors
    })

  }

  const { email, password } = body.data;

  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {

    return res.status(401).json({
      message: "E-mail ou senha inválidos"
    })

  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {

    return res.status(401).json({
      message: "E-mail ou senha inválidos"
    })

  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET ?? "dev_secret",
    {
      expiresIn: "1d"
    }
  );

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })

}
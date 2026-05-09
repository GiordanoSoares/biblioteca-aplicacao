import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

type TokenPayload = {
  id: string;
  role: string;
};

// verifica se a requisição possui um token JWT válido

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token não fornecido"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token inválido"
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET ?? "dev_secret"
    ) as TokenPayload;

    (req as any).user = {
      id: decoded.id,
      role: decoded.role
    };

    return next();
  } catch {
    return res.status(401).json({
      message: "Token inválido ou expirado"
    });
  }
}

// verifica se o usuário autenticado possui uma das roles permitidas

export function authorizeRoles(...roles: string[]) {

  return (req: Request, res: Response, next: NextFunction) => {

    const user = (req as any).user;

    if(!user){

      return res.status(401).json({
        message: "Usuário não autenticado"
      })

    }

    if(!roles.includes(user.role)){

      return res.status(403).json({
        message: "Acesso negado"
      })

    }

    return next();

  }

}
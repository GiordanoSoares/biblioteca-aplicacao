"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import api from "@/lib/axios"

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/card";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("admin@email.com");
  const [password, setPassword] = useState("123456");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {

    try {
      setIsLoading(true);

      const response = await api.post("/login", {
        email,
        password
      })

      Cookies.set("token", response.data.token);
      Cookies.set("userRole", response.data.user.role);
      Cookies.set("userName", response.data.user.name);

      toast.success("Login realizado com sucesso!");
      const role = response.data.user.role;

      if (role === "admin") {
        router.push("/dashboard");
      } else {
        router.push("/livros");
      }

    } catch {

      toast.error("E-mail ou senha inválidos.");

    } finally {

      setIsLoading(false);

    }

  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Tela de Login</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={(event) => {
              event.preventDefault();
              handleLogin();
            }} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="Email">Email</label>
                <input id="Email" value={email} type="email" placeholder="E-mail" onChange={(event) => setEmail(event.target.value)} className="p-2 border rounded-md" />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="password">Senha</label>
                <input id="password" value={password} type="password" onChange={(event) => setPassword(event.target.value)} placeholder="Senha" className="p-2 border rounded-md" />
              </div>
              <button className="p-2 border rounded-md cursor-pointer bg-blue-500 transition hover:bg-blue-500/90 text-white disabled:cursor-not-allowed" type="submit" disabled={isLoading}>{isLoading ? "Entrando" : "Entrar"}</button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
"use client"

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
} from "./ui/sidebar";

const navLinks = [
  {
    href: "/dashboard",
    label: "Dashboard",
    roles: ["admin"],
  },
  {
    href: "/livros",
    label: "Livros",
    roles: ["admin", "client"],
  },
  {
    href: "/reservas",
    label: "Reservas",
    roles: ["admin"],
  },
  {
    href: "/categorias",
    label: "Categorias",
    roles: ["admin"],
  },
];

export default function SideBar() {

  const router = useRouter();
  const pathName = usePathname();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const role = Cookies.get("userRole") ?? null;
    setUserRole(role);
  }, []);
  const allowedLinks = navLinks.filter((link) =>
    link.roles.includes(userRole ?? "")
  );

  function handleLogout() {
    Cookies.remove("token");
    Cookies.remove("userRole");
    Cookies.remove("userName");

    toast.success("Logout realizado com sucesso!");
    router.push("/");
  }

  return (

    <Sidebar>

      <SidebarContent>

        <div className="p-4">
          <Link href="/" className="text-lg font-semibold">
            Biblioteca
          </Link>
        </div>

        <SidebarGroup>

          <SidebarGroupContent>

            <SidebarMenu>

              {allowedLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathName === "/"
                    : pathName.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-md px-3 py-2 text-sm transition ${isActive
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

        <button
          onClick={handleLogout}
          className="mt-auto flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={18} />
          Sair
        </button>

      </SidebarContent>

    </Sidebar>

  )

}


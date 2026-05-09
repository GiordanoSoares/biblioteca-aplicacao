"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenuItem,
  SidebarMenu,
  SidebarMenuButton,
} from "./ui/sidebar";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/convidados", label: "Livros" },
  { href: "/recepcao", label: "Reservas" }
];

export default function SideBar() {

  const pathName = usePathname();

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

              {navLinks.map((link) => {

                const isActive = link.href === "/"
                  ? pathName === "/"
                  : pathName.startsWith(link.href);

                return (

                  <SidebarMenuItem key={link.href} >
                    <SidebarMenuButton isActive={isActive}>
                      <Link href={link.href}>
                        {link.label}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                )

              })}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

      </SidebarContent>

    </Sidebar>

  )

}


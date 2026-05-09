import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import SideBar from "@/components/SideBar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <SideBar />

      <main className="flex min-h-screen flex-1 flex-col">
        <header className="flex h-14 items-center border-b px-4">
          <SidebarTrigger className="cursor-pointer" />
        </header>

        <div className="flex flex-1 flex-col p-6">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
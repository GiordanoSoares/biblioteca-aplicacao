import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-md p-6 text-center">
        <h1 className="text-6xl font-bold">Oops!</h1>
        <p className="mt-4 text-sm text-gray-600">
          Desculpe, você não está autorizado a ver esta página.
        </p>
        <Link
          href="/livros"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-900/90"
        >
          Voltar
        </Link>
      </div>
    </main>
  );
}
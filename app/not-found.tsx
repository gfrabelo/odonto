import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-6 text-center">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-navy">Página não encontrada</h1>
        <Link href="/" className="button-primary mt-8">
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}

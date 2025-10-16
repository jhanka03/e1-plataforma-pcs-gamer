export default function HomePage() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold">Bienvenido a Plataforma PCs Gamer</h1>
      <p className="mt-4 text-gray-600">
        Usa el menú o ve directamente al{" "}
        <a href="/catalogo" className="text-blue-600 hover:underline">
          catálogo de PCs
        </a>.
      </p>
    </main>
  );
}

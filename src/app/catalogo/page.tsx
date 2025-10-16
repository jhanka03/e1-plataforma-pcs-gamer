"use client";
import { useState, useEffect } from "react";
import CategoriaCard from "@/components/CategoriaCard";

export default function CatalogoPage() {
  const [categorias, setCategorias] = useState<
    { id: number; nombre: string; descripcion: string; imagen: string }[]
  >([]);

  useEffect(() => {
    // Datos simulados (luego vendrán del backend)
    setCategorias([
      {
        id: 1,
        nombre: "PC Gamer Básica",
        descripcion: "Ideal para juegos casuales y estudiantes que quieren buen rendimiento.",
        imagen: "/images/pc1.jpg",
      },
      {
        id: 2,
        nombre: "PC Gamer Avanzada",
        descripcion: "Perfecta para gamers exigentes que buscan potencia y gráficos de alta calidad.",
        imagen: "/images/pc2.jpg",
      },
      {
        id: 3,
        nombre: "PC para Streaming",
        descripcion: "Optimizada para transmisiones en vivo y multitarea sin interrupciones.",
        imagen: "/images/pc3.jpg",
      },
    ]);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">Catálogo de PCs Gamer</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Explora las mejores categorías de equipos diseñados para ofrecerte el máximo rendimiento.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {categorias.map((cat) => (
          <CategoriaCard key={cat.id} categoria={cat} />
        ))}
      </div>
    </main>
  );
}

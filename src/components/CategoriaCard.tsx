interface Props {
  categoria: {
    id: number;
    nombre: string;
    descripcion: string;
    imagen: string;
  };
}

export default function CategoriaCard({ categoria }: Props) {
  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 border border-gray-700">
      <img
        src={categoria.imagen}
        alt={categoria.nombre}
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2 text-white">{categoria.nombre}</h2>
        <p className="text-gray-400 mb-4">{categoria.descripcion}</p>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
          Ver productos
        </button>
      </div>
    </div>
  );
}

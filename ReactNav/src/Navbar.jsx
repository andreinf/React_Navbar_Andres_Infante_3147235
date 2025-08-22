import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold">Mi App</div>

        {/* Menú horizontal para pantallas grandes */}
        <div className="hidden sm:flex gap-x-6 font-medium">
          <a href="#inicio" className="hover:underline hover:text-gray-200 transition">Inicio</a>
          <a href="#servicios" className="hover:underline hover:text-gray-200 transition">Servicios</a>
          <a href="#contacto" className="hover:underline hover:text-gray-200 transition">Contacto</a>
        </div>

        {/* Icono de menú móvil */}
        <div
          className="sm:hidden text-2xl cursor-pointer select-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="sm:hidden flex flex-col gap-4 p-4 bg-indigo-600">
          <a href="#inicio" className="hover:underline hover:text-gray-200 transition">Inicio</a>
          <a href="#servicios" className="hover:underline hover:text-gray-200 transition">Servicios</a>
          <a href="#contacto" className="hover:underline hover:text-gray-200 transition">Contacto</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

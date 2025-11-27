import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClasses = (path: string) =>
    `px-4 py-2 rounded-md transition ${
      location.pathname === path
        ? "bg-white text-black"
        : "text-gray-300 hover:text-white hover:bg-gray-800"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Imagen circular minimizada */}
        <img
          src="/img/logo_AC.png"
          alt="Logo"
          className="w-10 h-10 rounded-full object-cover border border-gray-600"
        />

        <div className="flex gap-4">
          <Link className={linkClasses("/")} to="/">Inicio</Link>
          <Link className={linkClasses("/sobre-mi")} to="/sobre-mi">Sobre mí</Link>
          <Link className={linkClasses("/proyectos")} to="/proyectos">Proyectos</Link>
          <Link className={linkClasses("/tecnologias")} to="/tecnologias">Tecnologías</Link>
          <Link className={linkClasses("/contacto")} to="/contacto">Contacto</Link>
        </div>
      </div>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 py-8 text-center border-t border-gray-700">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Mi Portafolio — hecho con React + Tailwind
      </p>
    </footer>
  );
}

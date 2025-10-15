import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; 

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-yellow-400 text-gray-900 px-6 py-4 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
   
        <div className="font-bold text-2xl">🔥EatSpace</div>

        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-orange-600 transition">Главная</Link>
          <Link to="/catalog" className="hover:text-orange-600 transition">Блюда</Link>
          <Link to="/about" className="hover:text-orange-600 transition">О нас</Link>
          <Link to="/gallery" className="hover:text-orange-600 transition">Галерея</Link>
        </div>

        <button
          className="md:hidden text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-3 flex flex-col items-center gap-4 bg-yellow-300 py-4 rounded-lg shadow-md">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">Главная</Link>
          <Link to="/catalog" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">Блюда</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">О нас</Link>
          <Link to="/gallery" onClick={() => setMenuOpen(false)} className="hover:text-orange-600">Галерея</Link>
        </div>
      )}
    </nav>
  );
}

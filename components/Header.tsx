import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/nosotros', label: 'Nosotros' },
    { path: '/cursos-talleres', label: 'Cursos y Talleres' },
    { path: '/museos', label: 'Museos' },
    { path: '/panteon-social', label: 'Panteón Social' },
    { path: '/agenda', label: 'Agenda' },
    { path: '/familia-piamontesa', label: 'Familia Piamontesa' },
    { path: '/galeria', label: 'Galería' },
    { path: '/socios', label: 'Socios' },
    { path: '/contacto', label: 'Contacto' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12  via-white to-[#A94442] rounded-full flex items-center justify-center">
              <img src="/sociedad-italiana-sunchales/sosciedaditaliana.png" />
            </div>
            <div className=" sm:block">
              <h1 className="text-[#6B8E23]">Sociedad Italiana</h1>
              <p className="text-xs text-gray-600">Tradición y Comunidad</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#6B8E23] text-white'
                    : 'text-gray-700 hover:bg-[#F5F0E6]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-[#F5F0E6]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 rounded-md text-sm transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#6B8E23] text-white'
                    : 'text-gray-700 hover:bg-[#F5F0E6]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoBojong from '../bojong.png'; 

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-soft transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20"> 
          {/* h-16 untuk mobile agar header tidak terlalu tebal, h-20 untuk desktop */}
          
          {/* Logo & Identitas */}
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={logoBojong} alt="Logo Desa Bojong" className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
            
            <div>
              <h1 className="text-primary font-bold text-base sm:text-lg leading-tight">Desa Bojong</h1>
              <p className="text-[10px] sm:text-xs text-gray-500">Kec. Karang Tengah</p>
            </div>
          </div>

          {/* Navigasi Tengah (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 font-medium text-gray-600 text-sm">
            <Link to="/" className="hover:text-secondary transition-colors border-b-2 border-transparent hover:border-accent pb-1">Home</Link>
            <Link to="/gis" className="hover:text-secondary transition-colors border-b-2 border-transparent hover:border-accent pb-1">Peta Desa</Link>
            <Link to="/surat" className="hover:text-secondary transition-colors border-b-2 border-transparent hover:border-accent pb-1">Surat Online</Link>
            <Link to="/berita" className="hover:text-secondary transition-colors border-b-2 border-transparent hover:border-accent pb-1">Berita</Link>
          </div>

          {/* Action Kanan */}
          <div className="flex items-center gap-3">
            
            {/* Tombol Login Desktop (Diperkecil) */}
            <Link 
              to="/login" 
              className="hidden sm:flex items-center gap-1.5 bg-primary text-white px-4 py-1.5 text-sm rounded-md font-medium hover:bg-secondary hover:shadow-md transition-all duration-300"
            >
              <LogIn size={16} />
              <span>Login</span>
            </Link>

            {/* Menu Hamburger untuk Mobile */}
            <button 
              onClick={toggleMenu}
              className="lg:hidden text-primary p-1.5 hover:bg-gray-100 rounded-md transition-colors focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
          </div>

        </div>
      </div>

      {/* 📱 Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0">
          <div className="flex flex-col px-4 pt-2 pb-5 space-y-1">
            <Link 
              to="/" 
              onClick={toggleMenu}
              className="block px-4 py-2.5 text-sm text-gray-700 font-medium hover:bg-gray-50 hover:text-primary rounded-md transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/gis" 
              onClick={toggleMenu} 
              className="block px-4 py-2.5 text-sm text-gray-700 font-medium hover:bg-gray-50 hover:text-primary rounded-md transition-colors"
            >
              Peta Desa
            </Link>
            <Link 
              to="/surat" 
              onClick={toggleMenu} 
              className="block px-4 py-2.5 text-sm text-gray-700 font-medium hover:bg-gray-50 hover:text-primary rounded-md transition-colors"
            >
              Surat Online
            </Link>
            <Link 
              to="/berita" 
              onClick={toggleMenu} 
              className="block px-4 py-2.5 text-sm text-gray-700 font-medium hover:bg-gray-50 hover:text-primary rounded-md transition-colors"
            >
              Berita
            </Link>
            
            {/* Tombol Login Mobile (Diperkecil) */}
            <div className="pt-3 pb-1 px-3 sm:hidden">
              <Link 
                to="/login" 
                onClick={toggleMenu}
                className="flex items-center justify-center gap-1.5 w-full bg-primary text-white px-4 py-2 text-sm rounded-md font-medium hover:bg-secondary transition-colors shadow-sm"
              >
                <LogIn size={16} />
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
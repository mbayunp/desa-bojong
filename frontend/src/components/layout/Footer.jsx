import React from 'react';
import { MapPin, Phone, Mail, Globe, MessageCircle, Camera, Video } from 'lucide-react';
// 1. IMPORT LOGO DI SINI
import logoBojong from '../bojong.png';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-primary to-secondary text-white pt-12 pb-6 border-t-4 border-accent mt-auto">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Kolom 1: Identitas */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {/* 2. GANTI DIV "DB" DENGAN IMG INI (DIBUNGKUS LINGKARAN PUTIH) */}
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 shadow-sm">
                <img src={logoBojong} alt="Logo Desa Bojong" className="w-full h-full object-contain" />
              </div>
              
              <div>
                <h2 className="text-xl font-bold text-accent">Desa Bojong</h2>
                <p className="text-sm opacity-90">Digital & Smart Village</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Pusat pelayanan informasi dan administrasi terpadu Desa Bojong, mewujudkan tata kelola pemerintahan yang transparan dan modern.
            </p>
          </div>

          {/* Kolom 2: Menu Cepat */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent border-b border-white/20 pb-2 inline-block">Menu Cepat</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-success rounded-full"></span> Profil Desa</a></li>
              <li><a href="/" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-success rounded-full"></span> Data Statistik</a></li>
              <li><a href="/gis" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-success rounded-full"></span> Peta GIS Desa</a></li>
              <li><a href="/surat" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-success rounded-full"></span> Surat Online</a></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent border-b border-white/20 pb-2 inline-block">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-0.5 shrink-0" />
                <span>Jl. Desa Bojong No.1, Kec. Karang Tengah, Kabupaten Cianjur, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent" />
                <span>(0263) 123456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent" />
                <span>pemdes@bojong.desa.id</span>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Mini Map / Sosial Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent border-b border-white/20 pb-2 inline-block">Sosial Media</h3>
            <div className="flex gap-4 mb-6">
              <a href="/" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <MessageCircle size={20} /> {/* Pengganti Facebook */}
              </a>
              <a href="/" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Camera size={20} /> {/* Pengganti Instagram */}
              </a>
              <a href="/" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Video size={20} /> {/* Pengganti Youtube */}
              </a>
            </div>
            {/* Placeholder untuk Mini Map GIS */}
            <div className="w-full h-24 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center text-sm font-medium text-white/50 relative overflow-hidden">
                <Globe className="absolute opacity-20" size={60} />
                <span className="relative z-10">Mini Map Preview</span>
            </div>
          </div>

        </div>
        
        <div className="border-t border-white/20 pt-6 text-center text-sm opacity-70">
          <p>&copy; {new Date().getFullYear()} Pemerintah Desa Bojong. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
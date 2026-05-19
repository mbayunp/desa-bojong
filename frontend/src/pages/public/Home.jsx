import React from 'react';
import { Users, Map, FileText, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-background pb-12">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 px-4 md:px-8 border-b-4 border-accent">
        {/* Pattern / Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Selamat Datang di Website Resmi <br className="hidden md:block" />
            <span className="text-accent">Desa Bojong</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
            Smart Village & Digital Service. Wujud komitmen kami dalam memberikan pelayanan digital yang cepat, transparan, dan modern untuk masyarakat.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/gis" className="bg-accent text-primary font-bold px-8 py-3.5 rounded-lg hover:bg-yellow-400 transition-all shadow-lg flex items-center justify-center gap-2">
              <Map size={20} /> Jelajahi Peta Desa
            </Link>
            <Link to="/surat" className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              <FileText size={20} /> Layanan Surat Online
            </Link>
          </div>
        </div>
      </section>

      {/* Statistik Cepat (Overlapping Hero) */}
      <section className="container mx-auto px-4 lg:px-8 relative z-20 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-blue-50 text-secondary rounded-xl flex items-center justify-center shrink-0">
              <Users size={28} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Penduduk</p>
              <p className="text-2xl font-bold text-primary">4.250 <span className="text-sm font-normal text-gray-400">Jiwa</span></p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-green-50 text-success rounded-xl flex items-center justify-center shrink-0">
              <Activity size={28} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Rukun Tetangga</p>
              <p className="text-2xl font-bold text-primary">24 <span className="text-sm font-normal text-gray-400">RT</span></p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-yellow-50 text-accent rounded-xl flex items-center justify-center shrink-0">
              <Users size={28} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Rukun Warga</p>
              <p className="text-2xl font-bold text-primary">06 <span className="text-sm font-normal text-gray-400">RW</span></p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
              <Map size={28} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Luas Wilayah</p>
              <p className="text-2xl font-bold text-primary">315 <span className="text-sm font-normal text-gray-400">Ha</span></p>
            </div>
          </div>

        </div>
      </section>
      
      {/* Tambahan Section lainnya bisa dilanjutkan di sini nanti (Berita, dsb) */}
    </div>
  );
};

export default Home;
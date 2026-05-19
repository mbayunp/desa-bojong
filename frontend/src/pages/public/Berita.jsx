import React from 'react';
import { Calendar, User, Tag, ChevronRight, Search, MapPin } from 'lucide-react';

const Berita = () => {
  return (
    <div className="bg-background min-h-screen pb-16">
      
      {/* 🌄 Hero Berita */}
      <section className="relative bg-primary py-20 px-4 md:px-8 border-b-4 border-accent">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1592659762303-90081d34b277?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent"></div>
        
        <div className="container mx-auto relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">Berita & Informasi <br/><span className="text-accent">Desa Bojong</span></h1>
          <p className="text-lg text-gray-200 max-w-xl">
            Portal informasi resmi. Transparan, Informatif, dan Aktual seputar kegiatan pemerintahan dan masyarakat Desa Bojong.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 mt-10">
        
        {/* 🧩 Kategori Filter (Pills) */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button className="px-5 py-2 rounded-full bg-primary text-accent font-medium text-sm shadow-soft">Semua Berita</button>
          <button className="px-5 py-2 rounded-full bg-white text-gray-600 font-medium text-sm border border-gray-200 hover:border-secondary hover:text-secondary transition-colors">Infrastruktur</button>
          <button className="px-5 py-2 rounded-full bg-white text-gray-600 font-medium text-sm border border-gray-200 hover:border-secondary hover:text-secondary transition-colors">Sosial</button>
          <button className="px-5 py-2 rounded-full bg-white text-gray-600 font-medium text-sm border border-gray-200 hover:border-secondary hover:text-secondary transition-colors">UMKM</button>
          <button className="px-5 py-2 rounded-full bg-white text-gray-600 font-medium text-sm border border-gray-200 hover:border-secondary hover:text-secondary transition-colors">Kesehatan</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* KIRI - Konten Utama Berita (Col 2) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* ⭐ Berita Utama (Featured News) */}
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden group cursor-pointer">
              <div className="h-64 md:h-80 w-full overflow-hidden relative bg-gray-200">
                {/* Dummy Image Placeholder */}
                <img src="https://images.unsplash.com/photo-1541888086225-ee5b24479383?q=80&w=1000&auto=format&fit=crop" alt="Pembangunan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-accent text-primary px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  Infrastruktur
                </div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> 28 Mei 2026</span>
                  <span className="flex items-center gap-1"><User size={14} /> Admin Desa</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 group-hover:text-secondary transition-colors leading-tight">
                  Pembangunan Jalan Dusun Mekarsari Tahap I Resmi Dimulai
                </h2>
                <p className="text-gray-600 mb-6 line-clamp-2 md:line-clamp-3">
                  Pemerintah Desa Bojong mulai melakukan pembangunan perbaikan aspal jalan sepanjang 1,2 KM di wilayah Dusun Mekarsari. Proyek ini didanai oleh Dana Desa tahun 2026 dan ditargetkan rampung pada akhir Juni.
                </p>
                <button className="text-primary font-semibold flex items-center gap-1 hover:text-secondary transition-colors">
                  Baca Selengkapnya <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* 📰 Grid Berita Regular */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card 1 */}
              <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden group cursor-pointer flex flex-col">
                <div className="h-48 w-full overflow-hidden bg-gray-100 relative">
                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop" alt="Kesehatan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-success text-white px-2.5 py-1 rounded text-xs font-bold uppercase">Kesehatan</div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Calendar size={12} /> 25 Mei 2026</span>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-secondary transition-colors leading-snug line-clamp-2">Kegiatan Posyandu Balita Rutin Bulan Mei Berjalan Lancar</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">Kegiatan posyandu rutin di Desa Bojong bulan ini diikuti oleh lebih dari 120 balita, diberikan imunisasi dan makanan bergizi tambahan.</p>
                  <button className="mt-auto text-primary font-medium text-sm flex items-center gap-1">Selengkapnya <ChevronRight size={16} /></button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden group cursor-pointer flex flex-col">
                <div className="h-48 w-full overflow-hidden bg-gray-100 relative">
                  <img src="https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=600&auto=format&fit=crop" alt="UMKM" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-blue-500 text-white px-2.5 py-1 rounded text-xs font-bold uppercase">UMKM</div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Calendar size={12} /> 22 Mei 2026</span>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-secondary transition-colors leading-snug line-clamp-2">Pelatihan Digital Marketing Untuk Pelaku UMKM Desa</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">Meningkatkan daya saing produk lokal, Pemdes menyelenggarakan pelatihan pemasaran online berbasis media sosial.</p>
                  <button className="mt-auto text-primary font-medium text-sm flex items-center gap-1">Selengkapnya <ChevronRight size={16} /></button>
                </div>
              </div>

            </div>
          </div>

          {/* KANAN - Sidebar Informasi (Col 1) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Search Box */}
            <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Search size={18} className="text-primary" /> Cari Informasi
              </h3>
              <div className="relative">
                <input type="text" placeholder="Masukkan kata kunci..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-accent p-1.5 rounded-md hover:bg-secondary transition-colors">
                  <Search size={16} />
                </button>
              </div>
            </div>

            {/* 📅 Agenda Desa */}
            <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100 border-t-4 border-t-accent">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-primary" /> Agenda Desa Terdekat
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0 border border-blue-100">
                    <span className="text-xs font-semibold uppercase">Jun</span>
                    <span className="text-lg font-bold leading-none">02</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">Kerja Bakti Bersih Desa</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12}/> Seluruh RW</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0 border border-blue-100">
                    <span className="text-xs font-semibold uppercase">Jun</span>
                    <span className="text-lg font-bold leading-none">05</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">Posyandu & Cek Kesehatan Lansia</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12}/> Balai Desa</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0 border border-blue-100">
                    <span className="text-xs font-semibold uppercase">Jun</span>
                    <span className="text-lg font-bold leading-none">10</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">Musdes (Musyawarah Desa)</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12}/> Aula Kantor Desa</p>
                  </div>
                </li>
              </ul>
              <button className="w-full mt-4 text-center text-sm text-primary font-semibold hover:text-secondary transition-colors">Lihat Semua Agenda</button>
            </div>

            {/* Berita Populer */}
            <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100">
               <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Tag size={18} className="text-primary" /> Topik Populer
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200 hover:bg-primary hover:text-white cursor-pointer transition-colors">Bantuan Sosial</span>
                <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200 hover:bg-primary hover:text-white cursor-pointer transition-colors">E-KTP</span>
                <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200 hover:bg-primary hover:text-white cursor-pointer transition-colors">Pajak PBB</span>
                <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200 hover:bg-primary hover:text-white cursor-pointer transition-colors">Jadwal Ronda</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Berita;
import React from 'react';
import { 
  FileText, Clock, CheckCircle, Activity, 
  Send, FileBadge, FileHeart, Briefcase, 
  Search, Download 
} from 'lucide-react';

const SuratOnline = () => {
  return (
    <div className="bg-background min-h-screen pb-16">
      
      {/* 📢 Banner Informasi */}
      <section className="bg-gradient-to-r from-primary to-secondary pt-12 pb-20 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="max-w-3xl text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Pelayanan Administrasi Digital</h1>
            <p className="text-lg opacity-90 mb-6 leading-relaxed">
              Ajukan surat kebutuhan Anda secara online tanpa harus datang ke kantor desa. Pantau status pengajuan secara real-time dari rumah.
            </p>
            <div className="flex items-center gap-4 text-sm font-medium bg-white/10 w-fit px-4 py-2 rounded-lg border border-white/20 mb-8">
              <Clock size={18} className="text-accent" />
              <span>Jam Pelayanan Verifikasi: 08.00 - 15.00 WIB</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 -mt-10">
        {/* 📊 Statistik Surat (Dummy) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100 flex flex-col">
            <span className="text-sm text-gray-500 font-medium mb-1">Total Pengajuan</span>
            <div className="flex items-end justify-between mt-auto">
              <span className="text-2xl font-bold text-primary">124</span>
              <FileText size={24} className="text-gray-300" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100 flex flex-col">
            <span className="text-sm text-gray-500 font-medium mb-1">Diproses RT</span>
            <div className="flex items-end justify-between mt-auto">
              <span className="text-2xl font-bold text-yellow-500">15</span>
              <Clock size={24} className="text-yellow-100" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100 flex flex-col">
            <span className="text-sm text-gray-500 font-medium mb-1">Diproses RW</span>
            <div className="flex items-end justify-between mt-auto">
              <span className="text-2xl font-bold text-blue-500">7</span>
              <Activity size={24} className="text-blue-100" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-soft border border-gray-100 flex flex-col">
            <span className="text-sm text-gray-500 font-medium mb-1">Selesai</span>
            <div className="flex items-end justify-between mt-auto">
              <span className="text-2xl font-bold text-success">102</span>
              <CheckCircle size={24} className="text-green-100" />
            </div>
          </div>
        </div>

        {/* 🧾 Section Jenis Surat */}
        <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
          <Send size={24} className="text-accent" /> Kategori Surat
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
              <FileBadge size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Surat Domisili</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">Untuk keperluan administrasi bukti tempat tinggal sah warga.</p>
            <button className="w-full py-2.5 bg-gray-50 text-primary font-semibold rounded-lg hover:bg-primary hover:text-accent transition-colors border border-gray-200 hover:border-primary">Ajukan Sekarang</button>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-success mb-4 group-hover:bg-success group-hover:text-white transition-colors">
              <Briefcase size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Surat Usaha (SKU)</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">Digunakan untuk legalitas UMKM dan syarat pengajuan modal usaha.</p>
            <button className="w-full py-2.5 bg-gray-50 text-primary font-semibold rounded-lg hover:bg-primary hover:text-accent transition-colors border border-gray-200 hover:border-primary">Ajukan Sekarang</button>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-pink-50 rounded-lg flex items-center justify-center text-pink-500 mb-4 group-hover:bg-pink-500 group-hover:text-white transition-colors">
              <FileHeart size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Pengantar Nikah</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">Persyaratan administrasi pengantar pernikahan ke KUA.</p>
            <button className="w-full py-2.5 bg-gray-50 text-primary font-semibold rounded-lg hover:bg-primary hover:text-accent transition-colors border border-gray-200 hover:border-primary">Ajukan Sekarang</button>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6 hover:-translate-y-1 transition-transform group">
            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-600 mb-4 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
              <FileText size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Keterangan Tidak Mampu</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">Surat SKTM untuk keperluan bantuan sosial dan pendidikan (KIP).</p>
            <button className="w-full py-2.5 bg-gray-50 text-primary font-semibold rounded-lg hover:bg-primary hover:text-accent transition-colors border border-gray-200 hover:border-primary">Ajukan Sekarang</button>
          </div>

        </div>

        {/* 🔄 Riwayat & Tracking Surat */}
        <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-primary">Riwayat & Tracking Surat</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" placeholder="Cari nomor surat..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary w-full md:w-64 text-sm" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm">
                  <th className="p-4 font-semibold">Tanggal</th>
                  <th className="p-4 font-semibold">Nama Pemohon</th>
                  <th className="p-4 font-semibold">Jenis Surat</th>
                  <th className="p-4 font-semibold">Status Tracking</th>
                  <th className="p-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-500">28 Mei 2026</td>
                  <td className="p-4 font-medium text-gray-800">Ahmad Fauzi</td>
                  <td className="p-4 text-primary">Surat Domisili</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium border border-yellow-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> Menunggu RT
                    </span>
                  </td>
                  <td className="p-4 text-center text-gray-400">-</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-500">24 Mei 2026</td>
                  <td className="p-4 font-medium text-gray-800">Siti Nurhaliza</td>
                  <td className="p-4 text-primary">Surat Usaha (SKU)</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium border border-blue-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span> Diproses RW
                    </span>
                  </td>
                  <td className="p-4 text-center text-gray-400">-</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-500">20 Mei 2026</td>
                  <td className="p-4 font-medium text-gray-800">Dede Kurniawan</td>
                  <td className="p-4 text-primary">Surat SKTM</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium border border-green-100">
                      <CheckCircle size={12} /> Selesai
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button className="inline-flex items-center gap-1 text-secondary hover:text-primary transition-colors font-medium">
                      <Download size={16} /> PDF
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SuratOnline;
import React, { useState } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup } from 'react-leaflet';
import { Layers, MapPin, Building, Activity, ShieldAlert } from 'lucide-react';
import L from 'leaflet';

// Fix untuk icon default Leaflet di React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const PetaDesa = () => {
  // Koordinat dummy (Area Karang Tengah, Cianjur)
  const centerPosition = [-6.816, 107.142]; 
  
  // Dummy Koordinat Batas Desa (Polygon)
  const batasDesaCoords = [
    [-6.812, 107.138],
    [-6.812, 107.148],
    [-6.820, 107.146],
    [-6.821, 107.136],
  ];

  // State untuk filter layer
  const [activeLayers, setActiveLayers] = useState({
    batasDesa: true,
    fasilitasUmum: true,
    jalan: true,
  });

  const toggleLayer = (layer) => {
    setActiveLayers({ ...activeLayers, [layer]: !activeLayers[layer] });
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-background">
      {/* Sidebar Kiri - Layer Control */}
      <aside className="w-80 bg-white border-r border-gray-200 shadow-soft z-10 flex flex-col hidden md:flex">
        <div className="p-5 border-b border-gray-100 bg-primary text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Layers size={22} className="text-accent" />
            Layer GIS
          </h2>
          <p className="text-xs text-gray-300 mt-1">Sistem Informasi Geografis Desa Bojong</p>
        </div>

        <div className="p-5 flex-1 overflow-y-auto">
          <h3 className="font-semibold text-gray-700 mb-4 border-b pb-2">Kontrol Peta</h3>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer border border-transparent hover:border-gray-100 transition-all">
              <input 
                type="checkbox" 
                checked={activeLayers.batasDesa}
                onChange={() => toggleLayer('batasDesa')}
                className="w-4 h-4 text-primary rounded focus:ring-primary accent-primary" 
              />
              <span className="flex-1 text-sm font-medium text-gray-700">Batas Desa Bojong</span>
              <div className="w-4 h-4 rounded-full bg-red-500/20 border-2 border-red-500"></div>
            </label>

            <label className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer border border-transparent hover:border-gray-100 transition-all">
              <input 
                type="checkbox" 
                checked={activeLayers.fasilitasUmum}
                onChange={() => toggleLayer('fasilitasUmum')}
                className="w-4 h-4 text-primary rounded focus:ring-primary accent-primary" 
              />
              <span className="flex-1 text-sm font-medium text-gray-700">Fasilitas Umum</span>
              <Building size={16} className="text-success" />
            </label>
          </div>

          <h3 className="font-semibold text-gray-700 mb-4 mt-8 border-b pb-2">Legenda</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-blue-600" /> Kantor Desa</li>
            <li className="flex items-center gap-3"><Activity size={16} className="text-green-600" /> Puskesmas / Posyandu</li>
            <li className="flex items-center gap-3"><ShieldAlert size={16} className="text-yellow-600" /> Pos Kamling</li>
          </ul>
        </div>
      </aside>

      {/* Area Peta Utama */}
      <main className="flex-1 relative">
        <MapContainer 
          center={centerPosition} 
          zoom={15} 
          style={{ height: '100%', width: '100%', zIndex: 0 }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Layer Batas Desa (Polygon) */}
          {activeLayers.batasDesa && (
            <Polygon 
              positions={batasDesaCoords} 
              pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.1, weight: 3 }} 
            >
              <Popup>Wilayah Administratif Desa Bojong</Popup>
            </Polygon>
          )}

          {/* Layer Fasilitas Umum (Markers) */}
          {activeLayers.fasilitasUmum && (
            <>
              {/* Dummy Marker Kantor Desa */}
              <Marker position={[-6.815, 107.142]}>
                <Popup>
                  <div className="font-sans">
                    <h3 className="font-bold text-primary mb-1">Kantor Desa Bojong</h3>
                    <p className="text-xs text-gray-600">Pusat Pemerintahan dan Pelayanan Administrasi.</p>
                  </div>
                </Popup>
              </Marker>
              
              {/* Dummy Marker Fasilitas Lain */}
              <Marker position={[-6.817, 107.145]}>
                <Popup>
                  <div className="font-sans">
                    <h3 className="font-bold text-success mb-1">Posyandu Flamboyan</h3>
                    <p className="text-xs text-gray-600">Layanan kesehatan balita & ibu hamil (RW 03).</p>
                  </div>
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>
        
        {/* Floating Panel untuk Mobile */}
        <div className="absolute top-4 right-4 z-[500] bg-white p-3 rounded-xl shadow-lg border border-gray-100 md:hidden flex flex-col gap-2">
           <Layers className="text-primary" size={24} />
        </div>
      </main>
    </div>
  );
};

export default PetaDesa;
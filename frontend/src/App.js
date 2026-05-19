import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/public/Home';
import PetaDesa from './pages/public/PetaDesa';
import SuratOnline from './pages/public/SuratOnline'; // Import Surat
import Berita from './pages/public/Berita'; // Import Berita

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-background">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gis" element={<PetaDesa />} />
            <Route path="/surat" element={<SuratOnline />} />
            <Route path="/berita" element={<Berita />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
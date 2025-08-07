import React, { useContext } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Login from './components/Login';
import PersonelListesi from './components/PersonelListesi';
import PersonelDetay from './components/PersonelDetay';
import IzinTalep from './components/IzinTalep';
import IzinOnay from './components/IzinOnay';
import PersonelEkle from './components/PersonelEkle'; // Yeni component'i import et

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <nav>
        <Link to="/login">Giriş Yap</Link> | 
        <Link to="/personel">Personel Listesi</Link> | 
        <Link to="/izin-talep">Yeni İzin Talebi</Link>
        {user && user.role === 'DAIRE_BASKANI' && (
          <>
            | <Link to="/izin-onay">İzin Onay</Link>
          </>
        )}
        {/* YENİ ŞARTLI LİNK */}
        {user && user.role === 'IK_SORUMLUSU' && (
          <>
            | <Link to="/personel-ekle">Yeni Personel Ekle</Link>
          </>
        )}
      </nav>
      <hr />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/personel" element={<PersonelListesi />} />
        <Route path="/personel/:tcNo" element={<PersonelDetay />} />
        <Route path="/izin-talep" element={<IzinTalep />} />
        <Route path="/izin-onay" element={<IzinOnay />} />
        <Route path="/personel-ekle" element={<PersonelEkle />} /> {/* Yeni rota */}
        <Route path="/" element={<h2>Ana Sayfa</h2>} />
      </Routes>
    </div>
  );
}

export default App;
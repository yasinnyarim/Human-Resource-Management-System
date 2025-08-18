import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import AppLayout from './components/layout/AppLayout';
import Login from './components/Login';
import PersonelListesi from './components/PersonelListesi';
import PersonelDetay from './components/PersonelDetay';
import IzinTalep from './components/IzinTalep';
import IzinOnay from './components/IzinOnay';
import PersonelEkle from './components/PersonelEkle';
import ProtectedRoute from './routes/ProtectedRoute';
import Unauthorized from './pages/Unauthorized';

function App() {
    return (
        <Routes>
            {/* public */}
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* app shell */}
            <Route element={<AppLayout />}>
                <Route index element={<h2>Ana Sayfa</h2>} />

                {/* SADECE PERSONEL */}
                <Route element={<ProtectedRoute allowedRoles={['PERSONEL']} />}>
                    <Route path="izin-talep" element={<IzinTalep />} />
                </Route>

                {/* IK + DB */}
                <Route element={<ProtectedRoute allowedRoles={['IK_SORUMLUSU', 'DAIRE_BASKANI']} />}>
                    <Route path="personel" element={<PersonelListesi />} />
                    <Route path="personel/:tcNo" element={<PersonelDetay />} />
                </Route>

                {/* SADECE DB */}
                <Route element={<ProtectedRoute allowedRoles={['DAIRE_BASKANI']} />}>
                    <Route path="izin-onay" element={<IzinOnay />} />
                </Route>

                {/* SADECE IK */}
                <Route element={<ProtectedRoute allowedRoles={['IK_SORUMLUSU']} />}>
                    <Route path="personel-ekle" element={<PersonelEkle />} />
                </Route>
            </Route>

            {/* fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;

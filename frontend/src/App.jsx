// frontend/src/App.jsx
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

import { Box, Typography } from '@mui/material';
import heroImage from './assets/home-hero.jpg';

/** Ana sayfa kahraman bölümü (full-bleed arkaplan) */
const HomeHero = () => {
    return (
        <Box
            sx={{
                position: 'relative',
                minHeight: { xs: 'calc(100dvh - 64px)', md: 'calc(100dvh - 64px)' },
                backgroundImage: `url(${heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: { xs: 'scroll', md: 'fixed' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {/* karartma */}
            <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.45)' }} />

            {/* içerik */}
            <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', color: '#fff', px: 2 }}>
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 800,
                        letterSpacing: 0.5,
                        mb: 1,
                        textShadow: '0 2px 10px rgba(0,0,0,.6)',
                    }}
                >
                    PERSONEL YÖNETİM SİSTEMİ
                </Typography>
                <Typography variant="subtitle1" sx={{ opacity: 0.95 }}>
                    İzin süreçleri, personel yönetimi ve onaylar tek ekranda.
                </Typography>
            </Box>
        </Box>
    );
};

function App() {
    return (
        <Routes>
            {/* public */}
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* app shell */}
            <Route element={<AppLayout />}>
                {/* Ana sayfa */}
                <Route index element={<HomeHero />} />

                {/* SADECE PERSONEL */}
                <Route element={<ProtectedRoute allowedRoles={['PERSONEL']} />}>
                    <Route path="izin-talep" element={<IzinTalep />} />
                </Route>

                {/* IK + DB */}
                <Route element={<ProtectedRoute allowedRoles={['IK_SORUMLUSU', 'DAIRE_BASKANI']} />}>
                    <Route path="personel" element={<PersonelListesi />} />
                    <Route path="personel/:tcNo" element={<PersonelDetay />} />
                </Route>

                {/* SADECE DAIRE_BASKANI */}
                <Route element={<ProtectedRoute allowedRoles={['DAIRE_BASKANI']} />}>
                    <Route path="izin-onay" element={<IzinOnay />} />
                </Route>

                {/* SADECE IK_SORUMLUSU */}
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

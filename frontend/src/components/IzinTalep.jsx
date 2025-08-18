// src/components/IzinTalep.jsx
import React, { useContext, useState } from 'react';
import http from '../api/http';
import { AuthContext } from '../context/AuthContext';

// Tarihi garantiye almak için yardımcı (YYYY-MM-DD)
const toYMD = (value) => {
    if (!value) return '';
    // input[type="date"] çoğu zaman zaten YYYY-MM-DD verir.
    // Yine de Date ile normalize edip geri yazıyoruz.
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
        // Geçersizse (örn. zaten string formatlı geldiyse) direkt döndür.
        return String(value);
    }
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
};

function IzinTalep() {
    const { user } = useContext(AuthContext); // user.tcNo burada
    const [izinTipi, setIzinTipi] = useState('Yıllık İzin');
    const [baslangicTarihi, setBaslangicTarihi] = useState('');
    const [bitisTarihi, setBitisTarihi] = useState('');
    const [aciklama, setAciklama] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (!user?.tcNo) {
            setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
            return;
        }
        if (!baslangicTarihi || !bitisTarihi) {
            setError('Başlangıç ve bitiş tarihleri zorunludur.');
            return;
        }
        // Tarih sıralaması kontrolü
        const start = new Date(baslangicTarihi);
        const end = new Date(bitisTarihi);
        if (end < start) {
            setError('Bitiş tarihi, başlangıç tarihinden önce olamaz.');
            return;
        }

        setLoading(true);
        try {
            const body = {
                personelTcNo: user.tcNo,
                izinTipi,
                baslangicTarihi: toYMD(baslangicTarihi),
                bitisTarihi: toYMD(bitisTarihi),
                aciklama,
            };

            // Backend: POST /api/izinler  (Auth: PERSONEL)
            await http.post('/izinler', body);

            setSuccessMessage('İzin talebiniz başarıyla oluşturuldu!');
            // Formu temizle
            setBaslangicTarihi('');
            setBitisTarihi('');
            setAciklama('');
            setIzinTipi('Yıllık İzin');
        } catch (err) {
            console.error('İzin talebi hatası:', err?.response || err);
            const status = err?.response?.status;
            if (status === 400) setError(err?.response?.data?.message || 'Geçersiz istek.');
            else if (status === 401) setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
            else if (status === 403) setError('İzin talebi oluşturma yetkiniz yok.');
            else setError('İzin talebi oluşturulurken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Yeni İzin Talebi</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 12 }}>
                    <label>İzin Tipi:&nbsp;</label>
                    <select value={izinTipi} onChange={(e) => setIzinTipi(e.target.value)}>
                        <option value="Yıllık İzin">Yıllık İzin</option>
                        <option value="Hastalık Raporu">Hastalık Raporu</option>
                        <option value="Mazeret İzni">Mazeret İzni</option>
                        <option value="Ücretsiz İzin">Ücretsiz İzin</option>
                    </select>
                </div>

                <div style={{ marginBottom: 12 }}>
                    <label>Başlangıç Tarihi:&nbsp;</label>
                    <input
                        type="date"
                        value={baslangicTarihi}
                        onChange={(e) => setBaslangicTarihi(e.target.value)}
                        required
                    />
                </div>

                <div style={{ marginBottom: 12 }}>
                    <label>Bitiş Tarihi:&nbsp;</label>
                    <input
                        type="date"
                        value={bitisTarihi}
                        onChange={(e) => setBitisTarihi(e.target.value)}
                        required
                    />
                </div>

                <div style={{ marginBottom: 12 }}>
                    <label>Açıklama:&nbsp;</label>
                    <textarea
                        value={aciklama}
                        onChange={(e) => setAciklama(e.target.value)}
                        rows={3}
                        style={{ minWidth: 260 }}
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Gönderiliyor...' : 'Talep Oluştur'}
                </button>
            </form>
        </div>
    );
}

export default IzinTalep;

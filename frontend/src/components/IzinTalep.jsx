import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function IzinTalep() {
    const navigate = useNavigate();
    const [izinTipi, setIzinTipi] = useState('Yıllık İzin');
    const [baslangicTarihi, setBaslangicTarihi] = useState('');
    const [bitisTarihi, setBitisTarihi] = useState('');
    const [aciklama, setAciklama] = useState('');
    
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        // Basit bir tarih kontrolü
        if (new Date(bitisTarihi) < new Date(baslangicTarihi)) {
            setError('Bitiş tarihi, başlangıç tarihinden önce olamaz.');
            return;
        }

        try {
            // ŞİMDİLİK TC NO'YU SABİT GİRİYORUZ. 
            // Gerçek uygulamada, login olan kullanıcının bilgisini alacağız.
            const personelTcNo = '11111111111'; 

            const params = new URLSearchParams();
            params.append('personelTcNo', personelTcNo);
            params.append('izinTipi', izinTipi);
            params.append('baslangicTarihi', baslangicTarihi);
            params.append('bitisTarihi', bitisTarihi);
            params.append('aciklama', aciklama);

            const response = await axios.post('http://localhost:8080/api/izinler', params);

            setSuccessMessage('İzin talebiniz başarıyla oluşturuldu!');
            console.log('Oluşturulan izin:', response.data);

            // Formu temizle
            setBaslangicTarihi('');
            setBitisTarihi('');
            setAciklama('');

        } catch (err) {
            setError('İzin talebi oluşturulurken bir hata oluştu.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Yeni İzin Talebi</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>İzin Tipi: </label>
                    <select value={izinTipi} onChange={e => setIzinTipi(e.target.value)}>
                        <option value="Yıllık İzin">Yıllık İzin</option>
                        <option value="Hastalık Raporu">Hastalık Raporu</option>
                        <option value="Mazeret İzni">Mazeret İzni</option>
                        <option value="Ücretsiz İzin">Ücretsiz İzin</option>
                    </select>
                </div>
                <div>
                    <label>Başlangıç Tarihi: </label>
                    <input type="date" value={baslangicTarihi} onChange={e => setBaslangicTarihi(e.target.value)} required />
                </div>
                <div>
                    <label>Bitiş Tarihi: </label>
                    <input type="date" value={bitisTarihi} onChange={e => setBitisTarihi(e.target.value)} required />
                </div>
                <div>
                    <label>Açıklama: </label>
                    <textarea value={aciklama} onChange={e => setAciklama(e.target.value)} />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                <button type="submit">Talep Oluştur</button>
            </form>
        </div>
    );
}

export default IzinTalep;

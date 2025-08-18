// src/components/IzinOnay.jsx
import React, { useEffect, useState } from 'react';
import http from '../api/http';

function IzinOnay() {
    const [izinler, setIzinler] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    const fetchData = async () => {
        setLoading(true);
        setError('');
        setInfo('');
        try {
            // ONAY_BEKLIYOR listesi
            const res = await http.get('/izinler', { params: { durum: 'ONAY_BEKLIYOR' } });
            setIzinler(res.data || []);
        } catch (e) {
            const status = e?.response?.status;
            if (status === 401) setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
            else if (status === 403) setError('Bu listeyi görme yetkiniz yok.');
            else setError('Onay bekleyen izinler getirilemedi.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDurum = async (id, yeniDurum) => {
        setError('');
        setInfo('');
        try {
            // Backend gereği: POST /api/izinler/{id}/durum  body: { yeniDurum: "ONAYLANDI" | "REDDEDILDI" }
            await http.post(`/izinler/${id}/durum`, { yeniDurum });
            setInfo(`İzin #${id} ${yeniDurum} olarak güncellendi.`);
            fetchData();
        } catch (e) {
            const status = e?.response?.status;
            if (status === 401) setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
            else if (status === 403) setError('Bu işlemi yapma yetkiniz yok.');
            else setError(`İzin #${id} güncellenirken bir hata oluştu.`);
        }
    };

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div style={{ color: 'crimson' }}>{error}</div>;

    return (
        <div>
            <h2>Onay Bekleyen İzin Talepleri</h2>
            {info && <p style={{ color: 'green' }}>{info}</p>}

            {izinler.length === 0 ? (
                <p>Onay bekleyen izin bulunmamaktadır.</p>
            ) : (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>TC No</th>
                        <th>İzin Tipi</th>
                        <th>Başlangıç</th>
                        <th>Bitiş</th>
                        <th>Açıklama</th>
                        <th>İşlemler</th>
                    </tr>
                    </thead>
                    <tbody>
                    {izinler.map((i) => (
                        <tr key={i.id}>
                            <td>{i.id}</td>
                            <td>{i.personelTcNo || i.tcNo || '-'}</td>
                            <td>{i.izinTipi}</td>
                            <td>{i.baslangicTarihi}</td>
                            <td>{i.bitisTarihi}</td>
                            <td>{i.aciklama}</td>
                            <td>
                                <button onClick={() => handleDurum(i.id, 'ONAYLANDI')}>Onayla</button>
                                <button onClick={() => handleDurum(i.id, 'REDDEDILDI')}>Reddet</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default IzinOnay;

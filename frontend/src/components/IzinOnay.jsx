import React, { useState, useEffect } from 'react';
import axios from 'axios';

function IzinOnay() {
    const [izinler, setIzinler] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [guncellemeMesaji, setGuncellemeMesaji] = useState('');

    const fetchOnayBekleyenIzinler = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8080/api/izinler', {
                params: { durum: 'ONAY_BEKLIYOR' }
            });
            setIzinler(response.data);
        } catch (err) {
            setError('Onay bekleyen izinler getirilemedi.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOnayBekleyenIzinler();
    }, []);

    const handleDurumGuncelle = async (izinId, yeniDurum) => {
        try {
            await axios.put(`http://localhost:8080/api/izinler/${izinId}/durum`, null, {
                params: { yeniDurum: yeniDurum }
            });
            setGuncellemeMesaji(`İzin #${izinId} başarıyla ${yeniDurum} olarak güncellendi.`);
            // Listeyi yenilemek için tekrar çekiyoruz
            fetchOnayBekleyenIzinler();
        } catch (err) {
            setError(`İzin #${izinId} güncellenirken bir hata oluştu.`);
            console.error(err);
        }
    };
    
    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;

    return (
        <div>
            <h2>Onay Bekleyen İzin Talepleri</h2>
            {guncellemeMesaji && <p style={{ color: 'green' }}>{guncellemeMesaji}</p>}
            {izinler.length === 0 ? (
                <p>Onay bekleyen izin bulunmamaktadır.</p>
            ) : (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>İzin Tipi</th>
                            <th>Başlangıç</th>
                            <th>Bitiş</th>
                            <th>Açıklama</th>
                            <th>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {izinler.map(izin => (
                            <tr key={izin.id}>
                                <td>{izin.id}</td>
                                <td>{izin.izinTipi}</td>
                                <td>{izin.baslangicTarihi}</td>
                                <td>{izin.bitisTarihi}</td>
                                <td>{izin.aciklama}</td>
                                <td>
                                    <button onClick={() => handleDurumGuncelle(izin.id, 'ONAYLANDI')}>Onayla</button>
                                    <button onClick={() => handleDurumGuncelle(izin.id, 'REDDEDILDI')}>Reddet</button>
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

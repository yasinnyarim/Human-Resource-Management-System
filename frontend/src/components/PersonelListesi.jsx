import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';

function PersonelListesi() {
  const [personeller, setPersoneller] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await http.get('/personel'); // Authorization header http.js’den gelir
        if (!mounted) return;
        setPersoneller(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error('Personel listesi hatası:', err?.response || err);
        const msg =
            err?.response?.status === 401
                ? 'Oturum bulunamadı. Lütfen tekrar giriş yapın.'
                : err?.response?.status === 403
                    ? 'Bu listeyi görüntüleme yetkiniz yok.'
                    : 'Veri çekerken bir hata oluştu.';
        setError(msg);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{ color: 'crimson' }}>{error}</div>;

  return (
      <div>
        <h1>Personel Listesi</h1>
        <ul>
          {personeller.map((p) => (
              <li key={p.id}>
                {p.firstName} {p.lastName} - {p.title}{' '}
                <Link to={`/personel/${p.tcNo}`}>Güncelle</Link>
              </li>
          ))}
        </ul>
      </div>
  );
}

export default PersonelListesi;

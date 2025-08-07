import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function PersonelListesi() {
  const [personeller, setPersoneller] = useState([]); // Başlangıçta boş dizi
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPersoneller = async () => {
      try {
        // withCredentials ayarını BURAYA TEKRAR EKLİYORUZ
        const response = await axios.get('http://localhost:8080/api/personel', { withCredentials: true });
        setPersoneller(response.data);
      } catch (err) {
        setError('Veri çekerken bir hata oluştu. Lütfen önce giriş yapın.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPersoneller();
  }, []);

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div>{error}</div>;

  // ÖNEMLİ KONTROL: Eğer personeller bir dizi değilse, boş bir şey render et.
  if (!Array.isArray(personeller)) {
    return <div>Veri formatı hatalı.</div>;
  }

  return (
    <div>
      <h1>Personel Listesi</h1>
      <ul>
        {personeller.map(personel => (
          <li key={personel.id}>
            {personel.firstName} {personel.lastName} - {personel.title}
            <Link to={`/personel/${personel.tcNo}`}> Güncelle </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PersonelListesi;
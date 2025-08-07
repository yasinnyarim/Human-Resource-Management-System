import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function PersonelDetay() {
    const { tcNo } = useParams(); // URL'den tcNo'yu al
    const navigate = useNavigate(); // Yönlendirme için

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Form alanları için state'ler
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [title, setTitle] = useState('');

    // Bu useEffect, sayfa ilk yüklendiğinde personelin mevcut bilgilerini çeker
    useEffect(() => {
        const fetchPersonelDetay = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/personel/${tcNo}`);
                const personel = response.data;
                // Gelen veriyle form alanlarını doldur
                setFirstName(personel.firstName);
                setLastName(personel.lastName);
                setTitle(personel.title);
            } catch (err) {
                setError('Personel bilgileri getirilemedi.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPersonelDetay();
    }, [tcNo]); // tcNo değiştiğinde bu efekt tekrar çalışır

    // Bu fonksiyon, form gönderildiğinde çalışır
    const handleUpdate = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setError('');

        try {
            // Backend'deki güncelleme endpoint'ine PUT isteği atıyoruz
            const response = await axios.put(
                `http://localhost:8080/api/personel/${tcNo}`,
                null, // PUT isteğinin body'si boş olabilir, çünkü verileri parametre olarak gönderiyoruz
                {
                    params: {
                        yeniAd: firstName,
                        yeniSoyad: lastName,
                        yeniUnvan: title
                    }
                }
            );

            console.log('Güncelleme başarılı:', response.data);
            setSuccessMessage('Personel bilgileri başarıyla güncellendi!');
            
            // 2 saniye sonra personel listesine geri dön
            setTimeout(() => {
                navigate('/personel');
            }, 2000);

        } catch (err) {
            setError('Güncelleme sırasında bir hata oluştu.');
            console.error(err);
        }
    };
    
    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div>
            <h2>Personel Güncelle: {tcNo}</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
            <form onSubmit={handleUpdate}>
                <div>
                    <label>Ad: </label>
                    <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>
                <div>
                    <label>Soyad: </label>
                    <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
                <div>
                    <label>Unvan: </label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
                </div>
                <button type="submit">Güncelle</button>
            </form>
        </div>
    );
}

export default PersonelDetay;
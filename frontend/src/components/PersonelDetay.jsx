// src/components/PersonelDetay.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import http from '../api/http';

function PersonelDetay() {
    const { tcNo } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName]   = useState('');
    const [title, setTitle]         = useState('');

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                // Auth header http (axios instance) ile otomatik gidiyor
                const res = await http.get(`/personel/${tcNo}`);
                const p = res.data;
                setFirstName(p.firstName || '');
                setLastName(p.lastName || '');
                setTitle(p.title || '');
            } catch (e) {
                const status = e?.response?.status;
                if (status === 401) setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
                else if (status === 403) setError('Bu işlemi yapma yetkiniz yok.');
                else setError('Personel bilgileri getirilemedi.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [tcNo]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        try {
            // JSON body ile PUT
            await http.put(`/personel/${tcNo}`, {
                firstName,
                lastName,
                title,
            });

            setSuccessMessage('Personel bilgileri başarıyla güncellendi!');
            setTimeout(() => navigate('/personel'), 1200);
        } catch (e) {
            const status = e?.response?.status;
            if (status === 401) setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.');
            else if (status === 403) setError('Bu işlemi yapma yetkiniz yok.');
            else setError('Güncelleme sırasında bir hata oluştu.');
        }
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div>
            <h2>Personel Güncelle: {tcNo}</h2>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

            <form onSubmit={handleUpdate}>
                <div>
                    <label>Ad:&nbsp;</label>
                    <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </div>
                <div>
                    <label>Soyad:&nbsp;</label>
                    <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </div>
                <div>
                    <label>Unvan:&nbsp;</label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <button type="submit">Güncelle</button>
            </form>
        </div>
    );
}

export default PersonelDetay;

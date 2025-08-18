import React, { useState } from 'react';
import http from '../api/http';

function PersonelEkle() {
    const [tcNo, setTcNo] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [title, setTitle] = useState('');
    const [role, setRole] = useState('PERSONEL');
    const [msg, setMsg] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setMsg('');
        try {
            const body = { tcNo, password, firstName, lastName, title, role };
            await http.post('/personel', body);
            setMsg('Personel eklendi.');
            setTcNo(''); setPassword(''); setFirstName(''); setLastName(''); setTitle(''); setRole('PERSONEL');
        } catch (e2) {
            const m = e2?.response?.status === 403 ? 'Yetkiniz yok.' : 'Personel eklenirken bir hata oluştu.';
            setMsg(m);
        }
    };

    return (
        <div>
            <h2>Yeni Personel Ekle</h2>
            {msg && (
                <p style={{ color: msg.includes('hata') || msg.includes('Yetkiniz') ? 'red' : 'green' }}>
                    {msg}
                </p>
            )}

            <form onSubmit={submit}>
                <div>TC Kimlik No: <input value={tcNo} onChange={e=>setTcNo(e.target.value)} required /></div>
                <div>Geçici Şifre: <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
                <div>Ad: <input value={firstName} onChange={e=>setFirstName(e.target.value)} required /></div>
                <div>Soyad: <input value={lastName} onChange={e=>setLastName(e.target.value)} required /></div>
                <div>Unvan: <input value={title} onChange={e=>setTitle(e.target.value)} /></div>
                <div>Rol:{' '}
                    <select value={role} onChange={e=>setRole(e.target.value)}>
                        <option value="PERSONEL">PERSONEL</option>
                        <option value="IK_SORUMLUSU">IK_SORUMLUSU</option>
                        <option value="DAIRE_BASKANI">DAIRE_BASKANI</option>
                    </select>
                </div>
                <button type="submit">Personeli Kaydet</button>
            </form>
        </div>
    );
}

export default PersonelEkle;

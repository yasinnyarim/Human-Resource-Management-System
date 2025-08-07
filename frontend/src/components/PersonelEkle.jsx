import React, { useState } from 'react';
import axios from 'axios';

function PersonelEkle() {
    const [tcNo, setTcNo] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [title, setTitle] = useState('');
    const [role, setRole] = useState('PERSONEL'); // Varsayılan rol

    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        const yeniPersonel = {
            tcNo,
            password,
            firstName,
            lastName,
            title,
            role
        };

        try {
            const response = await axios.post('http://localhost:8080/api/personel', yeniPersonel);
            setSuccessMessage(`Personel başarıyla eklendi: ${response.data.firstName} ${response.data.lastName}`);
            // Formu temizle
            setTcNo('');
            setPassword('');
            setFirstName('');
            setLastName('');
            setTitle('');
            setRole('PERSONEL');
        } catch (err) {
            setError('Personel eklenirken bir hata oluştu. Yetkiniz olmayabilir.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Yeni Personel Ekle</h2>
            <form onSubmit={handleSubmit}>
                <div><label>TC Kimlik No: </label><input type="text" value={tcNo} onChange={e => setTcNo(e.target.value)} required /></div>
                <div><label>Geçici Şifre: </label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div>
                <div><label>Ad: </label><input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} required /></div>
                <div><label>Soyad: </label><input type="text" value={lastName} onChange={e => setLastName(e.target.value)} required /></div>
                <div><label>Unvan: </label><input type="text" value={title} onChange={e => setTitle(e.target.value)} /></div>
                <div>
                    <label>Rol: </label>
                    <select value={role} onChange={e => setRole(e.target.value)}>
                        <option value="PERSONEL">PERSONEL</option>
                        <option value="IK_SORUMLUSU">İK SORUMLUSU</option>
                        <option value="DAIRE_BASKANI">DAİRE BAŞKANI</option>
                    </select>
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                <button type="submit">Personeli Kaydet</button>
            </form>
        </div>
    );
}

export default PersonelEkle;
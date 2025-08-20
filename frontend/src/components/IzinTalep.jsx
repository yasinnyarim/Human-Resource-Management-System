import React, { useState } from 'react';
import http from '../api/http'; // components -> api

export default function IzinTalep() {
    // Backend tarafında listede "Yıllık İzin, Hastalık Raporu, Mazeret" gördüğün için
    // value'ları birebir bu metinlerle gönderiyoruz.
    const [izinTipi, setIzinTipi] = useState('Yıllık İzin');
    const [baslangic, setBaslangic] = useState('');
    const [bitis, setBitis] = useState('');
    const [aciklama, setAciklama] = useState('');
    const [msg, setMsg] = useState(null);
    const [err, setErr] = useState(null);

    const submit = async (e) => {
        e.preventDefault();
        setMsg(null); setErr(null);

        try {
            // BE: POST /api/izin
            await http.post('/izin', {
                izinTipi,                 // dto'da alan adları bu şekilde ise direkt eşleşir
                baslangicTarihi: baslangic,
                bitisTarihi: bitis,
                aciklama,
            });

            setMsg('İzin talebiniz alındı.');
            setIzinTipi('Yıllık İzin');
            setBaslangic(''); setBitis(''); setAciklama('');
        } catch (e) {
            const status = e?.response?.status;
            const sMsg = e?.response?.data?.message || e?.response?.data || e.message;

            // daha önce "her şeye yetkiniz yok" yazıyordu; şimdi gerçek hata mesajını gösterelim
            if (status === 403) setErr('İzin talebi oluşturma yetkiniz yok.');
            else setErr(sMsg || 'Talep oluşturulamadı.');
        }
    };

    return (
        <div style={{ padding: 24 }}>
            <h1>Yeni İzin Talebi</h1>
            {msg && <p style={{ color: 'green' }}>{msg}</p>}
            {err && <p style={{ color: 'crimson' }}>{err}</p>}

            <form onSubmit={submit} style={{ maxWidth: 420 }}>
                <label>İzin Tipi:&nbsp;
                    <select value={izinTipi} onChange={e => setIzinTipi(e.target.value)}>
                        <option value="Yıllık İzin">Yıllık İzin</option>
                        <option value="Hastalık Raporu">Hastalık Raporu</option>
                        <option value="Mazeret">Mazeret</option>
                    </select>
                </label>

                <div style={{ marginTop: 12 }}>
                    <label>Başlangıç Tarihi:&nbsp;
                        <input type="date" value={baslangic} onChange={e => setBaslangic(e.target.value)} />
                    </label>
                </div>

                <div style={{ marginTop: 12 }}>
                    <label>Bitiş Tarihi:&nbsp;
                        <input type="date" value={bitis} onChange={e => setBitis(e.target.value)} />
                    </label>
                </div>

                <div style={{ marginTop: 12 }}>
                    <label>Açıklama:</label>
                    <br />
                    <textarea rows={4} value={aciklama} onChange={e => setAciklama(e.target.value)} />
                </div>

                <button type="submit" style={{ marginTop: 16 }}>Talep Oluştur</button>
            </form>
        </div>
    );
}

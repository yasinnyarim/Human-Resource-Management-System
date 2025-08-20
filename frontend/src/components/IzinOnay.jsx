import React, { useEffect, useState } from 'react';
import http from '../api/http'; // components -> api

export default function IzinOnay() {
    const [data, setData] = useState([]);
    const [err, setErr] = useState(null);
    const [loading, setLoading] = useState(true);

    const load = async () => {
        setErr(null); setLoading(true);
        try {
            // DAİRE BAŞKANI için bekleyen talepler
            const res = await http.get('/izin/pending');
            setData(res.data || []);
        } catch (e) {
            const status = e?.response?.status;
            const sMsg = e?.response?.data?.message || e?.response?.data || e.message;
            if (status === 403) setErr('Bu listeyi görme yetkiniz yok.');
            else setErr(sMsg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    // Bazı backendlerde /approve|/reject yerine PATCH /durum var.
    // Önce PATCH dener; 404 gelirse approve/reject fallback yapar.
    const changeStatus = async (id, durum) => {
        // 1) PATCH /api/izin/{id}/durum
        try {
            await http.patch(`/izin/${id}/durum`, { yeniDurum: durum });
            await load();
            return;
        } catch (e) {
            if (e?.response?.status !== 404) {
                alert(e?.response?.data?.message || `Durum güncellenemedi (${durum})`);
                return;
            }
        }

        // 2) Fallback: POST /approve | /reject
        try {
            if (durum === 'ONAYLANDI') {
                await http.post(`/izin/${id}/approve`, {});
            } else if (durum === 'REDDEDILDI') {
                await http.post(`/izin/${id}/reject`, {});
            }
            await load();
        } catch (e2) {
            alert(e2?.response?.data?.message || 'Onay/Reddet işlemi başarısız');
        }
    };

    const approve = (id) => changeStatus(id, 'ONAYLANDI');
    const reject  = (id) => changeStatus(id, 'REDDEDILDI');

    if (loading) return <div style={{ padding: 24 }}>Yükleniyor…</div>;
    if (err) return <div style={{ padding: 24, color: 'crimson' }}>{err}</div>;

    return (
        <div style={{ padding: 24 }}>
            <h1>İzin Onay</h1>
            {data.length === 0 && <div>Bekleyen izin talebi yok.</div>}

            <ul>
                {data.map((i) => (
                    <li key={i.id} style={{ marginBottom: 8 }}>
                        #{i.id} • {i.izinTipi} • {i.baslangicTarihi} → {i.bitisTarihi}
                        &nbsp;&nbsp;
                        <button onClick={() => approve(i.id)}>Onayla</button>
                        &nbsp;
                        <button onClick={() => reject(i.id)}>Reddet</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

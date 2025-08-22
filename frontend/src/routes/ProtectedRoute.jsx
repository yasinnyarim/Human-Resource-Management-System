// src/routes/ProtectedRoute.jsx
import React, { useContext, useMemo } from 'react';
import { Navigate, Outlet, useLocation, Link as RouterLink } from 'react-router-dom';
import { Box, CircularProgress, Typography, Paper, Stack, Button, Chip } from '@mui/material';
import { AuthContext } from '../context/AuthContext';

/** Rol adını standartlaştır: trim + uppercase + ROLE_ prefiksini kaldır */
function normalizeRole(r) {
    if (!r) return '';
    return r.toString().trim().toUpperCase().replace(/^ROLE_/, '');
}

/**
 * Kullanım:
 * <Route element={<ProtectedRoute allowedRoles={['IK_SORUMLUSU','DAIRE_BASKANI']} />}>
 *   <Route path="/personel" element={<PersonelListesi />} />
 * </Route>
 */
export default function ProtectedRoute({ allowedRoles }) {
    const { user } = useContext(AuthContext);
    const location = useLocation();
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    // AuthProvider user'ı set etmeden önce (token var ama user yok) kısa bekleme
    const isBooting = !!token && !user;

    // Normalize edilmiş değerler
    const normUserRole = useMemo(() => normalizeRole(user?.role), [user]);
    const normAllowed = useMemo(
        () =>
            Array.isArray(allowedRoles)
                ? allowedRoles.map(normalizeRole).filter(Boolean)
                : [],
        [allowedRoles]
    );

    // Geliştirici modunda konsola da yaz
    if (import.meta?.env?.DEV) {
        // eslint-disable-next-line no-console
        console.log('ProtectedRoute check', {
            rawUserRole: user?.role,
            normUserRole,
            allowedRoles,
            normAllowed,
            hasToken: !!token,
            isBooting,
            path: location.pathname,
        });
    }

    if (isBooting) {
        return (
            <Box sx={{ py: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <CircularProgress />
                <Typography variant="body2" color="text.secondary">
                    Oturum doğrulanıyor…
                </Typography>
            </Box>
        );
    }

    // 1) login değilse → /login
    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    // 2) rol kısıtlaması varsa ve kullanıcı rolü bu listede yoksa
    if (normAllowed.length > 0) {
        const isAllowed = normAllowed.includes(normUserRole);
        if (!isAllowed) {
            // DEV modda: yönlendirmek yerine teşhis kartını göster (neden engellendiğini ekranda gör)
            if (import.meta?.env?.DEV) {
                return (
                    <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
                        <Paper elevation={2} sx={{ p: 3, maxWidth: 720, width: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Bu sayfaya erişim engellendi (ProtectedRoute)
                            </Typography>
                            <Stack direction="row" spacing={1} sx={{ mb: 2 }} alignItems="center" flexWrap="wrap">
                                <Typography variant="body2">Senin rolün:</Typography>
                                <Chip color="primary" label={normUserRole || '—'} />
                                <Typography variant="body2" sx={{ ml: 1 }}>İzin verilen roller:</Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {normAllowed.length ? normAllowed.map(r => <Chip key={r} label={r} />) : <Chip label="(tanımsız)" />}
                                </Stack>
                            </Stack>

                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Eğer token içindeki authority `ROLE_DAIRE_BASKANI` ise, allowedRoles’e <b>DAIRE_BASKANI</b> vermen yeterlidir.
                                (Bu bileşen role adlarını normalize eder.)
                            </Typography>

                            <Stack direction="row" spacing={1}>
                                <Button component={RouterLink} to="/" variant="outlined">Ana sayfa</Button>
                                <Button component={RouterLink} to="/unauthorized" variant="contained">Unauthorized sayfasına git</Button>
                            </Stack>
                        </Paper>
                    </Box>
                );
            }

            // PROD’da klasik davranış
            return <Navigate to="/unauthorized" replace state={{ from: location }} />;
        }
    }

    // 3) izin ver → alt rotayı renderla
    return <Outlet />;
}

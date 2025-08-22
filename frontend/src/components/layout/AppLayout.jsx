import React, { useContext } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Stack, Box, Container } from '@mui/material';
import { AuthContext } from '../../context/AuthContext';

const AppLayout = () => {
    const { user, logoutAction } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const isHome = location.pathname === '/';

    const handleLogout = () => {
        logoutAction();
        navigate('/login');
    };

    const linkStyle = ({ isActive }) => ({
        color: '#fff',
        textDecoration: 'none',
        opacity: isActive ? 1 : 0.85,
        fontWeight: isActive ? 700 : 500,
        padding: '6px 10px',
        borderRadius: 8,
    });

    return (
        <Box sx={{ minHeight: '100dvh', bgcolor: '#fafafa' }}>
            <AppBar position="sticky" elevation={2}>
                <Toolbar sx={{ gap: 1 }}>
                    <Typography variant="h6" sx={{ flexShrink: 0, cursor: 'pointer' }} onClick={() => navigate('/')}>
                        Personel Sistemi
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{ ml: 2 }}>
                        <NavLink to="/" style={linkStyle}>
                            Ana Sayfa
                        </NavLink>

                        {!user && (
                            <NavLink to="/login" style={linkStyle}>
                                Giriş Yap
                            </NavLink>
                        )}

                        {/* SADECE PERSONEL: Yeni İzin Talebi */}
                        {user?.role === 'PERSONEL' && (
                            <NavLink to="/izin-talep" style={linkStyle}>
                                Yeni İzin Talebi
                            </NavLink>
                        )}

                        {/* IK_SORUMLUSU + DAIRE_BASKANI: Personel Listesi */}
                        {user && (user.role === 'IK_SORUMLUSU' || user.role === 'DAIRE_BASKANI') && (
                            <NavLink to="/personel" style={linkStyle}>
                                Personel Listesi
                            </NavLink>
                        )}

                        {/* DAIRE_BASKANI: İzin Onay */}
                        {user?.role === 'DAIRE_BASKANI' && (
                            <NavLink to="/izin-onay" style={linkStyle}>
                                İzin Onay
                            </NavLink>
                        )}

                        {/* IK_SORUMLUSU: Yeni Personel Ekle */}
                        {user?.role === 'IK_SORUMLUSU' && (
                            <NavLink to="/personel-ekle" style={linkStyle}>
                                Yeni Personel Ekle
                            </NavLink>
                        )}
                    </Stack>

                    <Box sx={{ flex: 1 }} />

                    {user && (
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Typography variant="body2" sx={{ color: 'white', opacity: 0.9 }}>
                                {user.tcNo} — {user.role}
                            </Typography>
                            <Button color="inherit" variant="outlined" onClick={handleLogout}>
                                Çıkış
                            </Button>
                        </Stack>
                    )}
                </Toolbar>
            </AppBar>

            {/* Ana sayfada full-bleed; diğer sayfalarda Container */}
            {isHome ? (
                <Box component="main">
                    <Outlet />
                </Box>
            ) : (
                <Container maxWidth="lg" sx={{ py: 3 }}>
                    <Outlet />
                </Container>
            )}
        </Box>
    );
};

export default AppLayout;

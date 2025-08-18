// src/components/Login.jsx
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Card,
    CardContent,
    CardHeader,
    TextField,
    Button,
    Typography,
    InputAdornment,
    IconButton,
    Alert,
    Stack,
    Link as MuiLink,
} from "@mui/material";
import { Visibility, VisibilityOff, Person, Lock } from "@mui/icons-material";

import http from "../api/http"; // ortak axios instance
import { getRoleFromToken, getSubjectFromToken } from "../utils/jwt";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const { loginAction } = useContext(AuthContext);

    const [form, setForm] = useState({ tcNo: "", password: "" });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");

    const handleChange = (e) => {
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErr("");
        setLoading(true);

        try {
            // Backend: POST /api/auth/login -> { jwt, tcNo, role }
            const res = await http.post("/auth/login", {
                username: form.tcNo,
                password: form.password,
            });

            const jwt = res.data?.jwt;
            if (!jwt) throw new Error("Token alınamadı");

            // 1) token'ı sakla
            localStorage.setItem("token", jwt);

            // 2) rol / tcNo öncelikle backend'in döndürdüğünü kullan
            const roleFromApi = res.data?.role;     // IK_SORUMLUSU | DAIRE_BASKANI | PERSONEL
            const tcNoFromApi = res.data?.tcNo;

            // 3) fallback: JWT içinden oku (backend role dönmezse)
            const role =
                roleFromApi || getRoleFromToken(jwt) || "PERSONEL";
            const tcNo =
                tcNoFromApi || getSubjectFromToken(jwt) || form.tcNo;

            // 4) global state
            loginAction({ tcNo, role });

            // 5) role'e göre yönlendir
            if (role === "DAIRE_BASKANI") navigate("/izin-onay");
            else if (role === "IK_SORUMLUSU") navigate("/personel");
            else navigate("/izin-talep");

        } catch (error) {
            console.error(error);
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "Giriş başarısız. TC Kimlik No veya şifre hatalı olabilir.";
            setErr(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            minHeight="100dvh"
            display="grid"
            sx={{
                placeItems: "center",
                px: 2,
                background: "linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)",
            }}
        >
            <Card sx={{ width: "100%", maxWidth: 420, boxShadow: 8 }}>
                <CardHeader
                    title="Personel Sistemi"
                    subheader="Lütfen giriş yapın"
                    sx={{ textAlign: "center", pb: 0 }}
                />
                <CardContent>
                    <Stack spacing={2} component="form" onSubmit={handleSubmit}>
                        {err && <Alert severity="error">{err}</Alert>}

                        <TextField
                            name="tcNo"
                            label="TC Kimlik No"
                            value={form.tcNo}
                            onChange={handleChange}
                            required
                            autoFocus
                            inputProps={{ inputMode: "numeric" }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            name="password"
                            label="Şifre"
                            type={showPass ? "text" : "password"}
                            value={form.password}
                            onChange={handleChange}
                            required
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="şifreyi göster/gizle"
                                            onClick={() => setShowPass((v) => !v)}
                                            edge="end"
                                        >
                                            {showPass ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading}
                        >
                            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
                        </Button>

                        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
                            Yardım lazım mı?{" "}
                            <MuiLink href="#" underline="hover">
                                İK ile iletişime geç
                            </MuiLink>
                        </Typography>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Login;

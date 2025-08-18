import React, { createContext, useEffect, useState } from 'react';
import { parseJWT, getRoleFromToken, getSubjectFromToken } from '../utils/jwt';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        const role = getRoleFromToken(token) || 'PERSONEL';
        const tcNo = getSubjectFromToken(token) || null;

        if (tcNo) {
            setUser({ tcNo, role });
        }
    }, []);

    const loginAction = (userData) => setUser(userData);

    const logoutAction = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginAction, logoutAction }}>
            {children}
        </AuthContext.Provider>
    );
};

import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const loginAction = (userData) => {
        setUser(userData);
    };

    const logoutAction = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginAction, logoutAction }}>
            {children}
        </AuthContext.Provider>
    );
};
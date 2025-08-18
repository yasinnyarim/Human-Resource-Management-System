// src/routes/ProtectedRoute.jsx
import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * Kullanim:
 * <Route element={<ProtectedRoute allowedRoles={['IK_SORUMLUSU','DAIRE_BASKANI']} />}>
 *   <Route path="/personel" element={<PersonelListesi />} />
 * </Route>
 */
export default function ProtectedRoute({ allowedRoles }) {
    const { user } = useContext(AuthContext);

    // 1) login değilse → /login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 2) rol kısıtlaması varsa ve kullanıcı rolü bu listede yoksa → /unauthorized
    if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
        const isAllowed = allowedRoles.includes(user.role);
        if (!isAllowed) return <Navigate to="/unauthorized" replace />;
    }

    // 3) izin ver → alt rotayı renderla
    return <Outlet />;
}

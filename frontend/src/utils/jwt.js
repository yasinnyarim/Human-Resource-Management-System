function base64UrlDecode(input) {
    input = input.replace(/-/g, '+').replace(/_/g, '/');
    const pad = input.length % 4;
    if (pad) input += '='.repeat(4 - pad);
    try { return atob(input); } catch { return null; }
}

export function parseJWT(token) {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = base64UrlDecode(parts[1]);
    if (!payload) return null;
    try { return JSON.parse(payload); } catch { return null; }
}

export function isTokenExpired(token) {
    const p = parseJWT(token);
    if (!p || !p.exp) return true;
    return p.exp <= Math.floor(Date.now() / 1000);
}

export function getRoleFromToken(token) {
    const p = parseJWT(token);
    if (!p) return null;

    // authorities: ["ROLE_X"] veya [{authority:"ROLE_X"}]
    if (Array.isArray(p.authorities) && p.authorities.length > 0) {
        const first = p.authorities[0];
        const val = typeof first === 'string' ? first : first?.authority;
        if (val) return val.replace(/^ROLE_/, '');
    }

    // roles: ["X"] veya ["ROLE_X"]
    if (Array.isArray(p.roles) && p.roles.length > 0) {
        return String(p.roles[0]).replace(/^ROLE_/, '');
    }

    // role: "X"
    if (p.role) return String(p.role).replace(/^ROLE_/, '');

    // scope içinde "ROLE_" geçen ifade
    if (typeof p.scope === 'string') {
        const maybe = p.scope.split(/\s+/).find(s => s.startsWith('ROLE_'));
        if (maybe) return maybe.replace(/^ROLE_/, '');
    }

    return null;
}

export function getSubjectFromToken(token) {
    const p = parseJWT(token);
    return p?.sub || null;
}

// src/api/auth.routes.ts
// Express routes for authentication endpoints
import { Router } from 'express';
import { register, login, validateSession, refreshTokens, logout, } from '../services/authService.js';
const router = Router();
function getBearerToken(req) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        return authHeader.substring(7);
    }
    const body = req.body;
    return typeof body?.token === 'string' ? body.token : null;
}
// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { email, password, profile } = (req.body ?? {});
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }
        const result = await register({
            email,
            password,
            profile: profile,
        });
        res.status(201).json({ data: result });
    }
    catch (error) {
        res
            .status(400)
            .json({ error: error instanceof Error ? error.message : 'Registration failed' });
    }
});
// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = (req.body ?? {});
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }
        const result = await login({ email, password });
        res.status(200).json({ data: result });
    }
    catch (error) {
        res
            .status(401)
            .json({ error: error instanceof Error ? error.message : 'Login failed' });
    }
});
// GET|POST /api/auth/validate - validate current session token
const validate = async (req, res) => {
    try {
        const token = getBearerToken(req);
        if (!token) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }
        const result = await validateSession(token);
        if (!result) {
            res.status(401).json({ error: 'Session validation failed' });
            return;
        }
        res.status(200).json({ data: result });
    }
    catch (error) {
        res
            .status(401)
            .json({ error: error instanceof Error ? error.message : 'Session validation failed' });
    }
};
router.get('/validate', validate);
router.post('/validate', validate);
// POST /api/auth/refresh - rotate tokens using a refresh token
router.post('/refresh', async (req, res) => {
    try {
        const { refreshToken } = (req.body ?? {});
        if (!refreshToken) {
            res.status(400).json({ error: 'refreshToken is required' });
            return;
        }
        const result = await refreshTokens(refreshToken);
        if (!result) {
            res.status(401).json({ error: 'Token refresh failed' });
            return;
        }
        res.status(200).json({ data: result });
    }
    catch (error) {
        res
            .status(401)
            .json({ error: error instanceof Error ? error.message : 'Token refresh failed' });
    }
});
// POST /api/auth/logout - revoke a refresh token
router.post('/logout', async (req, res) => {
    try {
        const { refreshToken } = (req.body ?? {});
        if (refreshToken) {
            await logout(refreshToken);
        }
        res.status(200).json({ data: { success: true } });
    }
    catch (error) {
        res
            .status(500)
            .json({ error: error instanceof Error ? error.message : 'Logout failed' });
    }
});
export default router;
//# sourceMappingURL=auth.routes.js.map
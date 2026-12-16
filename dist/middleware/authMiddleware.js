// src/middleware/authMiddleware.ts
// Express middleware for protecting routes with JWT
import { verifyToken } from '../lib/auth.js';
export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ error: 'No token provided' });
        return;
    }
    const token = authHeader.substring(7);
    const payload = verifyToken(token);
    if (!payload) {
        res.status(401).json({ error: 'Invalid or expired token' });
        return;
    }
    req.user = { userId: payload.userId, email: payload.email };
    next();
};
export const authenticateOptional = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        next();
        return;
    }
    const token = authHeader.substring(7);
    const payload = verifyToken(token);
    if (payload) {
        req.user = { userId: payload.userId, email: payload.email };
    }
    next();
};
//# sourceMappingURL=authMiddleware.js.map
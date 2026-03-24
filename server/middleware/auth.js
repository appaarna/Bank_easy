const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../config/db');

function hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
}

async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({ message: 'Not authenticated' });
        }

        // Verify JWT signature
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }

        // Check session in DB (not revoked, not expired)
        const tokenHash = hashToken(token);
        const [rows] = await pool.query(
            'SELECT * FROM bank_user_jwt WHERE token_hash = ? AND revoked = FALSE AND exp > NOW()',
            [tokenHash]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Session revoked or expired' });
        }

        req.user = { cid: decoded.cid, email: decoded.email };
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = { authMiddleware, hashToken };

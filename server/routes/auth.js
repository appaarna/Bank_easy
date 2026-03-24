const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { authMiddleware, hashToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Check if email already exists
        const [existing] = await pool.query('SELECT cid FROM bank_user WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const cid = crypto.randomUUID();
        const cpwd_hash = await bcrypt.hash(password, 12);

        await pool.query(
            'INSERT INTO bank_user (cid, cname, email, phone, cpwd_hash, balance) VALUES (?, ?, ?, ?, ?, ?)',
            [cid, name, email, phone, cpwd_hash, 10000.00]
        );

        res.status(201).json({ message: 'Account created successfully' });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const [users] = await pool.query('SELECT * FROM bank_user WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];
        const match = await bcrypt.compare(password, user.cpwd_hash);
        if (!match) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Create JWT
        const token = jwt.sign(
            { cid: user.cid, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Store session in DB
        const tokenHash = hashToken(token);
        const decoded = jwt.decode(token);
        const expDate = new Date(decoded.exp * 1000);

        await pool.query(
            'INSERT INTO bank_user_jwt (cid, token_hash, exp) VALUES (?, ?, ?)',
            [user.cid, tokenHash, expDate]
        );

        // Set httpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.VERCEL === '1' ? 'none' : 'lax',
            maxAge: 60 * 60 * 1000, // 1 hour
        });

        res.json({
            message: 'Login successful',
            user: {
                cid: user.cid,
                name: user.cname,
                email: user.email,
                phone: user.phone,
                balance: user.balance,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// POST /api/auth/logout
router.post('/logout', authMiddleware, async (req, res) => {
    try {
        const token = req.cookies.token;
        const tokenHash = hashToken(token);

        await pool.query(
            'UPDATE bank_user_jwt SET revoked = TRUE WHERE token_hash = ?',
            [tokenHash]
        );

        res.clearCookie('token');
        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const [users] = await pool.query(
            'SELECT cid, cname, email, phone, balance, created_at FROM bank_user WHERE cid = ?',
            [req.user.cid]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const user = users[0];
        res.json({
            cid: user.cid,
            name: user.cname,
            email: user.email,
            phone: user.phone,
            balance: user.balance,
            created_at: user.created_at,
        });
    } catch (error) {
        console.error('Me error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;

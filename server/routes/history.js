const express = require('express');
const pool = require('../config/db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/history
router.get('/', authMiddleware, async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT 
        t.txn_id,
        t.amount,
        t.description,
        t.created_at,
        t.sender_cid,
        t.receiver_cid,
        s.cname AS sender_name,
        s.email AS sender_email,
        r.cname AS receiver_name,
        r.email AS receiver_email
      FROM bank_transactions t
      JOIN bank_user s ON t.sender_cid = s.cid
      JOIN bank_user r ON t.receiver_cid = r.cid
      WHERE t.sender_cid = ? OR t.receiver_cid = ?
      ORDER BY t.created_at DESC
      LIMIT 50`,
            [req.user.cid, req.user.cid]
        );

        const transactions = rows.map((row) => ({
            txn_id: row.txn_id,
            amount: row.amount,
            description: row.description,
            created_at: row.created_at,
            type: row.sender_cid === req.user.cid ? 'debit' : 'credit',
            counterparty: row.sender_cid === req.user.cid
                ? { name: row.receiver_name, email: row.receiver_email }
                : { name: row.sender_name, email: row.sender_email },
        }));

        res.json({ transactions });
    } catch (error) {
        console.error('History error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;

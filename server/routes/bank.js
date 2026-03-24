const express = require('express');
const pool = require('../config/db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/bank/balance
router.get('/balance', authMiddleware, async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT balance FROM bank_user WHERE cid = ?',
            [req.user.cid]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ balance: rows[0].balance });
    } catch (error) {
        console.error('Balance error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// POST /api/bank/transfer
router.post('/transfer', authMiddleware, async (req, res) => {
    const conn = await pool.getConnection();

    try {
        const { recipient, amount, description } = req.body;
        const transferAmount = parseFloat(amount);

        if (!recipient || !transferAmount || transferAmount <= 0) {
            conn.release();
            return res.status(400).json({ message: 'Valid recipient and amount are required' });
        }

        await conn.beginTransaction();

        // Find recipient by email or phone
        const [recipients] = await conn.query(
            'SELECT cid, cname, email FROM bank_user WHERE email = ? OR phone = ?',
            [recipient, recipient]
        );

        if (recipients.length === 0) {
            await conn.rollback();
            conn.release();
            return res.status(404).json({ message: 'Recipient not found' });
        }

        const receiverCid = recipients[0].cid;

        if (receiverCid === req.user.cid) {
            await conn.rollback();
            conn.release();
            return res.status(400).json({ message: 'Cannot transfer to yourself' });
        }

        // Check sender balance
        const [senderRows] = await conn.query(
            'SELECT balance FROM bank_user WHERE cid = ? FOR UPDATE',
            [req.user.cid]
        );

        if (senderRows.length === 0 || parseFloat(senderRows[0].balance) < transferAmount) {
            await conn.rollback();
            conn.release();
            return res.status(400).json({ message: 'Insufficient balance' });
        }

        // Lock receiver row too
        await conn.query('SELECT cid FROM bank_user WHERE cid = ? FOR UPDATE', [receiverCid]);

        // Debit sender
        await conn.query(
            'UPDATE bank_user SET balance = balance - ? WHERE cid = ?',
            [transferAmount, req.user.cid]
        );

        // Credit receiver
        await conn.query(
            'UPDATE bank_user SET balance = balance + ? WHERE cid = ?',
            [transferAmount, receiverCid]
        );

        // Record transaction
        await conn.query(
            'INSERT INTO bank_transactions (sender_cid, receiver_cid, amount, description) VALUES (?, ?, ?, ?)',
            [req.user.cid, receiverCid, transferAmount, description || '']
        );

        await conn.commit();
        conn.release();

        res.json({
            message: 'Transfer successful',
            recipient: { name: recipients[0].cname, email: recipients[0].email },
            amount: transferAmount,
        });
    } catch (error) {
        await conn.rollback();
        conn.release();
        console.error('Transfer error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;

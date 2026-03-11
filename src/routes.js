const express = require('express');
const walletService = require('./walletService');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

router.post('/users', (req, res) => {
  try {
    const { userId } = req.body;
    const user = walletService.createUser(userId);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/deposit', (req, res) => {
  try {
    const { userId, amount } = req.body;
    const balance = walletService.deposit(userId, amount);
    res.json({ balance });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/withdraw', (req, res) => {
  try {
    const { userId, amount } = req.body;
    const balance = walletService.withdraw(userId, amount);
    res.json({ balance });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/balance/:userId', (req, res) => {
  try {
    const balance = walletService.getBalance(req.params.userId);
    res.json({ balance });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;

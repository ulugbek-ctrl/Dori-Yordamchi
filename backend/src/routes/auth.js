const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = [];

router.post('/register', async (req, res) => {
  try {
    const { name, phone, password } = req.body;
    if (!name || !phone || !password)
      return res.status(400).json({ error: 'Barcha maydonlarni to\'ldiring' });

    const existing = users.find(u => u.phone === phone);
    if (existing)
      return res.status(400).json({ error: 'Bu telefon raqam allaqachon ro\'yxatdan o\'tgan' });

    const hashed = await bcrypt.hash(password, 10);
    const user = { id: Date.now(), name, phone, password: hashed, createdAt: new Date() };
    users.push(user);

    const token = jwt.sign({ id: user.id, phone: user.phone }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
    res.json({ token, user: { id: user.id, name: user.name, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ error: 'Xato yuz berdi' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    const user = users.find(u => u.phone === phone);
    if (!user) return res.status(400).json({ error: 'Foydalanuvchi topilmadi' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: 'Parol noto\'g\'ri' });

    const token = jwt.sign({ id: user.id, phone: user.phone }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
    res.json({ token, user: { id: user.id, name: user.name, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ error: 'Xato yuz berdi' });
  }
});

module.exports = router;

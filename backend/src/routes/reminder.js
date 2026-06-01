const express = require('express');
const router = express.Router();

const reminders = [];

router.get('/:userId', (req, res) => {
  const userReminders = reminders.filter(r => r.userId === req.params.userId);
  res.json(userReminders);
});

router.post('/', (req, res) => {
  const { userId, medicineName, dose, times, startDate, endDate, notes } = req.body;
  if (!userId || !medicineName || !times)
    return res.status(400).json({ error: 'Majburiy maydonlar to\'ldirilmagan' });

  const reminder = {
    id: Date.now().toString(),
    userId,
    medicineName,
    dose: dose || '',
    times: Array.isArray(times) ? times : [times],
    startDate: startDate || new Date().toISOString().split('T')[0],
    endDate: endDate || null,
    notes: notes || '',
    active: true,
    createdAt: new Date()
  };

  reminders.push(reminder);
  res.status(201).json(reminder);
});

router.put('/:id', (req, res) => {
  const idx = reminders.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Eslatma topilmadi' });

  reminders[idx] = { ...reminders[idx], ...req.body, id: req.params.id };
  res.json(reminders[idx]);
});

router.delete('/:id', (req, res) => {
  const idx = reminders.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Eslatma topilmadi' });

  reminders.splice(idx, 1);
  res.json({ message: 'Eslatma o\'chirildi' });
});

module.exports = router;

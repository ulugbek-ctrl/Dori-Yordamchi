require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const medicineRoutes = require('./routes/medicine');
const reminderRoutes = require('./routes/reminder');
const aiRoutes = require('./routes/ai');
const scanRoutes = require('./routes/scan');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'DoriBot API ishlayapti!', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/reminder', reminderRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/scan', scanRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server xatosi yuz berdi' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`DoriBot server ${PORT} portda ishlamoqda`);
});

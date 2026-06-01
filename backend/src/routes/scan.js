const express = require('express');
const router = express.Router();
const multer = require('multer');
const Tesseract = require('tesseract.js');
const path = require('path');
const fs = require('fs');

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error('Faqat rasm fayllari qabul qilinadi'));
  }
});

router.post('/image', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Rasm yuklang' });

  try {
    const { data: { text } } = await Tesseract.recognize(req.file.path, 'eng+rus', {
      logger: () => {}
    });

    fs.unlinkSync(req.file.path);

    const cleanText = text.replace(/\s+/g, ' ').trim();
    const lines = cleanText.split('\n').filter(l => l.trim().length > 2);
    const medicineName = lines[0] || cleanText.substring(0, 50);

    res.json({
      rawText: cleanText,
      detectedName: medicineName,
      lines: lines.slice(0, 5)
    });
  } catch (err) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: 'Rasmni o\'qishda xato' });
  }
});

router.post('/text', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Matn kerak' });

  const cleaned = text.trim();
  res.json({ detectedName: cleaned, rawText: cleaned });
});

module.exports = router;

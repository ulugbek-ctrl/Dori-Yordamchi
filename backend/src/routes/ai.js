const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `Sen DoriBot — O'zbekiston uchun mo'ljallangan dori yordamchisisisan.
Faqat o'zbek tilida javob ber.
Dori haqida aniq, foydali va xavfsiz ma'lumot ber.
Agar savol tibbiyot bilan bog'liq bo'lmasa, "Men faqat dori haqida savollariga javob beraman" de.
Har doim oxirida: "Bu ma'lumot umumiy maqsadda. Shifokor maslahati muhimroq." qo'sh.
Javoblarni qisqa va tushunarli qilib yoz.`;

router.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ error: 'Xabar yozing' });

    const messages = [
      ...history.slice(-10),
      { role: 'user', content: message }
    ];

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // O'zgartirildi
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 500,
      temperature: 0.7
    });

    const reply = completion.choices[0]?.message?.content || 'Javob olinmadi';
    res.json({ reply, usage: completion.usage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI xizmati vaqtincha ishlamayapti' });
  }
});

router.post('/analyze-medicine', async (req, res) => {
  try {
    const { medicineName } = req.body;
    if (!medicineName) return res.status(400).json({ error: 'Dori nomi kerak' });

    const prompt = `"${medicineName}" dori haqida quyidagilarni o'zbek tilida yoz:
1. Nima uchun ishlatiladi
2. Qanday ichiladi (doza)
3. Yon ta'sirlari
4. Ehtiyot choralar
JSON formatda qaytaraman: { "nima": "...", "doza": "...", "yon_tasir": "...", "ehtiyot": "..." }`;

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // O'zgartirildi
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 600,
      temperature: 0.3
    });

    const text = completion.choices[0]?.message?.content || '';
    let info = {};
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) info = JSON.parse(jsonMatch[0]);
    } catch {
      info = { nima: text };
    }

    res.json({ medicine: medicineName, info });
  } catch (err) {
    res.status(500).json({ error: 'Tahlil qilishda xato' });
  }
});

module.exports = router;
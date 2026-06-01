# 💊 DoriBot — O'zbek Dori Yordamchisi

O'zbekiston uchun mo'ljallangan dori ma'lumotlari va AI maslahat platformasi.

## 🗂️ Loyiha tuzilmasi

```
doribot/
├── backend/          ← Node.js + Express API
├── frontend-web/     ← React web ilovasi  
└── mobile/           ← React Native (Expo) mobile ilova
```

---

## 🚀 Ishga tushirish

### 1. Groq API kalitini oling (BEPUL)
1. https://console.groq.com ga o'ting
2. Ro'yxatdan o'ting
3. "API Keys" → "Create API Key"
4. Kalitni nusxalab oling

---

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# .env faylini oching va GROQ_API_KEY ga kalitingizni yozing
npm run dev
```

Server `http://localhost:5000` da ishlaydi.

---

### 3. Frontend Web

```bash
cd frontend-web
npm install
npm start
```

Brauzerda `http://localhost:3000` da ochiladi.

---

### 4. Mobile (Expo)

```bash
cd mobile
npm install
npx expo start
```

- **Android:** Expo Go ilovasini yuklab, QR kodni skan qiling
- **iOS:** Kamera bilan QR kodni skan qiling
- **Emulator:** `a` (Android) yoki `i` (iOS) bosing

**Muhim:** `mobile/src/services/api.js` faylida `BASE_URL` ni o'zgartiring:
- Android emulator: `http://10.0.2.2:5000/api`
- Haqiqiy telefon: `http://YOUR_COMPUTER_IP:5000/api`

---

## ✨ Xususiyatlar

| Xususiyat | Tavsif |
|-----------|--------|
| 🤖 AI Chat | Groq API (bepul) orqali dori haqida savol-javob |
| 🔍 Dori qidirish | Nom bo'yicha qidirish va tahlil |
| ⏰ Eslatmalar | Dori ichish vaqtini belgilash |
| 👨‍👩‍👧 Oila profili | Bir necha oila a'zosi uchun |
| 📷 Skan | Dori nomini kiriting (OCR qo'llab-quvvatlanadi) |

---

## 🛠️ Texnologiyalar

**Backend:** Node.js, Express, Groq SDK, JWT, Multer, Tesseract.js  
**Web:** React 18, React Router, Axios  
**Mobile:** React Native, Expo, React Navigation  

---

## 📱 Play Market / App Store uchun

Mobile ilovani publish qilish:
```bash
cd mobile
npx expo build:android   # APK/AAB
npx expo build:ios       # IPA
```

Yoki Expo EAS Build ishlatish:
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

---

## ⚠️ Eslatma

Bu ilova umumiy ma'lumot beradi. Shifokor maslahati har doim muhimroq.

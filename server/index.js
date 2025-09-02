// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// حمّل ملف .env من نفس مجلد server بشكل صريح
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// نثبت مسارات ملفات الواجهات والملفات المرفوعة (لو عندك)
app.use('/student-ui', express.static(path.join(__dirname, '../student-ui')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const excuseRoutes = require('./routes/excuses');
app.use('/api/excuses', excuseRoutes);

// Route فحص سريع
app.get('/', (req, res) => {
  res.send('✅ السـيرفر فعّال و الاتصال بـ MongoDB قيد التجربة');
});

// ====== اتصال MongoDB ======
const uri = process.env.MONGO_URI;
console.log('DEBUG MONGO_URI length:', (uri || '').length); // يفيدنا في التشخيص

if (!uri) {
  console.error('❌ MONGO_URI غير موجود! تأكد من .env في server وأن الاسم صحيح.');
  process.exit(1); // نوقف بدل ما ندخل في errors بدون فايدة
}

mongoose
  .connect(uri, {
    // اعتبارًا من Mongoose 7 كثير من الخيارات الافتراضية ممتازة،
    // ما يحتاج تضيف useNewUrlParser/useUnifiedTopology
  })
  .then(() => {
    console.log('✅ MongoDB Connected');
  })
  .catch((err) => {
    console.error('❌ Connection error:');
    console.error(err.message);
    process.exit(1);
  });

// ====== تشغيل السيرفر ======
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



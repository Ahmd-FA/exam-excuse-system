const express = require('express');
const router = express.Router();
const multer = require('multer');
const ExcuseRequest = require('../models/ExcuseRequest');

// تخزين الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'server/uploads'),
  filename:    (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

/* (1) إضافة عذر */
router.post('/submit', upload.single('file'), async (req, res) => {
  try {
    const newExcuse = new ExcuseRequest({
      studentName:    req.body.studentName,
      studentId:      req.body.studentId,
      department:     req.body.department,
      courseName:     req.body.courseName,
      instructorName: req.body.instructorName,
      reason:         req.body.reason,
      file:           req.file ? req.file.filename : undefined,
      status:         req.body.status || 'under review',
      submittedAt:    new Date()
    });
    await newExcuse.save();
    res.status(201).json({ message: '✔️ تم إرسال العذر بنجاح', data: newExcuse });
  } catch (error) {
    res.status(500).json({ message: '❌ حدث خطأ أثناء الإرسال', error: error.message });
  }
});

/* (2) جلب كل الأعذار */
router.get('/', async (req, res) => {
  try {
    const excuses = await ExcuseRequest.find().sort({ submittedAt: -1 });
    res.json(excuses);
  } catch {
    res.status(500).json({ error: 'حدث خطأ أثناء جلب الأعذار' });
  }
});

/* (3) جلب عذر واحد */
router.get('/:id', async (req, res) => {
  try {
    const excuse = await ExcuseRequest.findById(req.params.id);
    if (!excuse) return res.status(404).json({ error: 'العذر غير موجود' });
    res.json(excuse);
  } catch {
    res.status(500).json({ error: 'حدث خطأ أثناء الجلب' });
  }
});

/* (4) تعديل (يدعم ملف جديد اختياريًا) */
router.put('/:id', upload.single('file'), async (req, res) => {
  try {
    const patch = {
      studentName:    req.body.studentName,
      studentId:      req.body.studentId,
      department:     req.body.department,
      courseName:     req.body.courseName,
      instructorName: req.body.instructorName,
      reason:         req.body.reason
    };
    if (req.file) patch.file = req.file.filename;

    const updated = await ExcuseRequest.findByIdAndUpdate(req.params.id, patch, { new: true });
    if (!updated) return res.status(404).json({ error: 'العذر غير موجود' });
    res.json({ message: 'تم التعديل بنجاح', data: updated });
  } catch {
    res.status(500).json({ error: 'فشل التعديل' });
  }
});

/* (5) تغيير الحالة */
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['accepted', 'rejected', 'under review'];
    if (!allowed.includes(status)) return res.status(400).json({ error: 'قيمة الحالة غير صحيحة' });

    const updated = await ExcuseRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) return res.status(404).json({ error: 'العذر غير موجود' });
    res.json({ message: 'تم تحديث الحالة', data: updated });
  } catch {
    res.status(500).json({ error: 'فشل تحديث الحالة' });
  }
});

/* (6) حذف */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await ExcuseRequest.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'العذر غير موجود' });
    res.json({ message: 'تم الحذف بنجاح' });
  } catch {
    res.status(500).json({ error: 'فشل الحذف' });
  }
});

module.exports = router;





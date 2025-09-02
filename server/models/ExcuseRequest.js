const mongoose = require('mongoose');

const excuseRequestSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  studentId: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  courseName: {
    type: String,
    required: true
  },
  instructorName: {
    type: String,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  file: {
    type: String, // اسم أو مسار الملف المرفوع
    required: true
  },
  status: {
    type: String,
    default: "under review" // حالات: accepted - rejected - under review
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ExcuseRequest', excuseRequestSchema);

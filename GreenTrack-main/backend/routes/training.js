const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', 'uploads', 'training');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safe = ext === '.webm' ? '.webm' : '.mp4';
    cb(null, `training-${Date.now()}-${Math.round(Math.random() * 1e9)}${safe}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (['video/mp4', 'video/webm'].includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only MP4 and WebM video files are allowed'));
    }
  },
});

function uploadSingle(req, res, next) {
  upload.single('video')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File too large. Maximum size is 50MB.',
        });
      }
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err) {
      return res.status(400).json({ success: false, message: err.message || 'Upload failed' });
    }
    next();
  });
}

/**
 * POST /api/training/upload
 */
router.post('/upload', uploadSingle, (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No video file provided' });
    }

    const title = String(req.body.title || '').trim();
    const description = String(req.body.description || '').trim();
    const host = `${req.protocol}://${req.get('host')}`;
    const videoUrl = `${host}/uploads/training/${req.file.filename}`;

    return res.status(200).json({
      success: true,
      videoUrl,
      title,
      description,
      filename: req.file.filename,
    });
  } catch (e) {
    console.error('Training upload error:', e);
    return res.status(500).json({ success: false, message: 'Server error during upload' });
  }
});

module.exports = router;

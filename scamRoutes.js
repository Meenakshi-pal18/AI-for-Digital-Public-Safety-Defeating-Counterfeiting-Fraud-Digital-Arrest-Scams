import express from 'express';
import multer from 'multer';
import { analyzeArrest, analyzeImage, analyzeLink, analyzeQR, analyzeText } from '../controllers/scamController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/text', protect, analyzeText);
router.post('/image', protect, upload.single('image'), analyzeImage);
router.post('/link', protect, analyzeLink);
router.post('/qr', protect, upload.single('image'), analyzeQR);
router.post('/arrest', protect, analyzeArrest);

export default router;

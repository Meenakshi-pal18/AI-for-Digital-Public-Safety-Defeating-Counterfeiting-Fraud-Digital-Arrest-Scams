import express from 'express';
import { createReport, deleteReport, getReports } from '../controllers/reportController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/create', protect, createReport);
router.get('/get', protect, getReports);
router.delete('/delete/:id', protect, deleteReport);

export default router;

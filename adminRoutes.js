import express from 'express';
import { getAdminStats, getUsers } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/users', protect, adminOnly, getUsers);
router.get('/stats', protect, adminOnly, getAdminStats);

export default router;

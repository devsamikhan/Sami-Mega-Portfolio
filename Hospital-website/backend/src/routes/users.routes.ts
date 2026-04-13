import { Router } from 'express';
import { getProfile } from '../controllers/users.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/profile', authenticateToken, getProfile);

export default router;

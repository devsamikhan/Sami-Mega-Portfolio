import { Router } from 'express';
import { bookAppointment, getMyPatientAppointments, updateAppointmentStatus } from '../controllers/appointments.controller';
import { authenticateToken, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticateToken, authorizeRole(['PATIENT', 'ADMIN']), bookAppointment);
router.get('/me', authenticateToken, authorizeRole(['PATIENT']), getMyPatientAppointments);
router.patch('/:id/status', authenticateToken, updateAppointmentStatus);

export default router;

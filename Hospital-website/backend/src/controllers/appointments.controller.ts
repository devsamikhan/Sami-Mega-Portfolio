import { Request, Response } from 'express';
import prisma from '../prisma';
import { AppointmentStatus, Role } from '@prisma/client';

export const bookAppointment = async (req: Request, res: Response) => {
  try {
    const patientId = (req as any).user.id;
    const { doctorId, departmentId, appointmentDate, appointmentTime, reason } = req.body;

    const existingAppointment = await prisma.appointment.findFirst({
      where: { doctorId, appointmentDate: new Date(appointmentDate), appointmentTime },
    });

    if (existingAppointment) {
      return res.status(400).json({ error: 'This time slot is already booked for the selected doctor.' });
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        doctorId,
        departmentId,
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        reason,
        status: AppointmentStatus.PENDING,
      },
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getMyPatientAppointments = async (req: Request, res: Response) => {
  try {
    const patientId = (req as any).user.id;
    const appointments = await prisma.appointment.findMany({
      where: { patientId },
      include: {
        doctor: { select: { user: { select: { firstName: true, lastName: true } }, specialty: true } },
        department: { select: { name: true } },
      },
      orderBy: { appointmentDate: 'asc' },
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const user = (req as any).user;

    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });

    // Ensure only doctor or admin can change to certain statuses, 
    // or patient can cancel their own.
    if (user.role === Role.PATIENT && status !== AppointmentStatus.CANCELLED) {
       return res.status(403).json({ error: 'Patients can only cancel appointments.' });
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { status },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

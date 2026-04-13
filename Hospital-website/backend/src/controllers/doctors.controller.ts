import { Request, Response } from 'express';
import prisma from '../prisma';

export const getDoctors = async (req: Request, res: Response) => {
  try {
    const { specialty, departmentId } = req.query;

    const doctors = await prisma.doctor.findMany({
      where: {
        ...(specialty && { specialty: String(specialty) }),
        ...(departmentId && { departments: { some: { id: String(departmentId) } } }),
      },
      include: {
        user: {
          select: { firstName: true, lastName: true, phone: true },
        },
        departments: {
          select: { id: true, name: true },
        },
      },
    });

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getDoctorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: {
        user: {
          select: { firstName: true, lastName: true, email: true },
        },
        departments: true,
        feedbacks: true,
      },
    });

    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

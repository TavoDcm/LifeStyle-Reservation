import { Request, Response } from 'express'
import prisma from '../prisma'

export const getProfesionales = async (req: Request, res: Response): Promise<void> => {
  try {
    const profesionales = await prisma.profesional.findMany({
      where: { activo: true },
      include: { servicios: { include: { servicio: true } } },
    })
    res.json(profesionales)
  } catch {
    res.status(500).json({ error: 'Error al obtener profesionales' })
  }
}

export const getProfesionalesByServicio = async (req: Request, res: Response): Promise<void> => {
  const { servicioId } = req.params
  try {
    const profesionales = await prisma.profesional.findMany({
      where: {
        activo: true,
        servicios: { some: { servicioId: Number(servicioId) } },
      },
    })
    res.json(profesionales)
  } catch {
    res.status(500).json({ error: 'Error al obtener profesionales por servicio' })
  }
}

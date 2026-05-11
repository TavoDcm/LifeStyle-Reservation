import { Request, Response } from 'express'
import prisma from '../prisma'

export const getServicios = async (req: Request, res: Response): Promise<void> => {
  try {
    const servicios = await prisma.servicio.findMany({
      where: { activo: true },
      include: { categoria: true },
    })
    res.json(servicios)
  } catch {
    res.status(500).json({ error: 'Error al obtener servicios' })
  }
}

export const getServicioById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params
  try {
    const servicio = await prisma.servicio.findUnique({
      where: { id: Number(id) },
      include: { categoria: true, profesionales: { include: { profesional: true } } },
    })
    if (!servicio) {
      res.status(404).json({ error: 'Servicio no encontrado' })
      return
    }
    res.json(servicio)
  } catch {
    res.status(500).json({ error: 'Error al obtener servicio' })
  }
}
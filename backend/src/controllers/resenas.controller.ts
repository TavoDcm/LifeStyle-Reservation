import { Request, Response } from 'express'
import prisma from '../prisma'
import { AuthRequest } from '../middlewares/auth.middleware'

export const getResenas = async (req: Request, res: Response): Promise<void> => {
  try {
    const resenas = await prisma.resena.findMany({
      include: { usuario: { select: { nombre: true, apellido: true } } },
      orderBy: { createdAt: 'desc' },
    })
    res.json(resenas)
  } catch {
    res.status(500).json({ error: 'Error al obtener reseñas' })
  }
}

export const crearResena = async (req: AuthRequest, res: Response): Promise<void> => {
  const { reservaId, calificacion, comentario } = req.body
  const usuarioId = req.usuarioId

  if (!reservaId || !calificacion) {
    res.status(400).json({ error: 'reservaId y calificacion son requeridos' })
    return
  }

  if (calificacion < 1 || calificacion > 5) {
    res.status(400).json({ error: 'La calificacion debe ser entre 1 y 5' })
    return
  }

  try {
    // Verificar que la reserva pertenece al usuario
    const reserva = await prisma.reserva.findUnique({ where: { id: Number(reservaId) } })

    if (!reserva || reserva.usuarioId !== usuarioId) {
      res.status(403).json({ error: 'Solo puedes reseñar tus propias reservas' })
      return
    }

    const resena = await prisma.resena.create({
      data: {
        usuarioId: usuarioId!,
        reservaId: Number(reservaId),
        calificacion: Number(calificacion),
        comentario: comentario || null,
      },
    })

    res.status(201).json({ mensaje: 'Reseña creada exitosamente', resena })
  } catch {
    res.status(500).json({ error: 'Error al crear reseña. Es posible que ya hayas reseñado esta reserva.' })
  }
}
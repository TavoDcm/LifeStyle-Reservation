import { Request, Response } from 'express'
import prisma from '../prisma'
import { AuthRequest } from '../middlewares/auth.middleware'

export const crearReserva = async (req: AuthRequest, res: Response): Promise<void> => {
  const { servicioId, profesionalId, fecha, hora, notas } = req.body
  const usuarioId = req.usuarioId

  if (!servicioId || !profesionalId || !fecha || !hora) {
    res.status(400).json({ error: 'servicioId, profesionalId, fecha y hora son requeridos' })
    return
  }

  try {
    // Verificar que el horario no esté ocupado
    const conflicto = await prisma.reserva.findFirst({
      where: {
        profesionalId: Number(profesionalId),
        fecha: new Date(fecha),
        hora,
        estado: { in: ['pendiente', 'confirmada'] },
      },
    })

    if (conflicto) {
      res.status(409).json({ error: 'El horario ya está ocupado' })
      return
    }

    const reserva = await prisma.reserva.create({
      data: {
        usuarioId: usuarioId!,
        servicioId: Number(servicioId),
        profesionalId: Number(profesionalId),
        fecha: new Date(fecha),
        hora,
        notas: notas || null,
        estado: 'confirmada',
      },
      include: {
        servicio: true,
        profesional: true,
      },
    })

    res.status(201).json({ mensaje: 'Reserva creada exitosamente', reserva })
  } catch {
    res.status(500).json({ error: 'Error al crear reserva' })
  }
}

export const getMisReservas = async (req: AuthRequest, res: Response): Promise<void> => {
  const usuarioId = req.usuarioId
  try {
    const reservas = await prisma.reserva.findMany({
      where: { usuarioId: usuarioId! },
      include: { servicio: true, profesional: true },
      orderBy: { fecha: 'desc' },
    })
    res.json(reservas)
  } catch {
    res.status(500).json({ error: 'Error al obtener reservas' })
  }
}

export const cancelarReserva = async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params
  const usuarioId = req.usuarioId

  try {
    const reserva = await prisma.reserva.findUnique({ where: { id: Number(id) } })

    if (!reserva) {
      res.status(404).json({ error: 'Reserva no encontrada' })
      return
    }

    if (reserva.usuarioId !== usuarioId) {
      res.status(403).json({ error: 'No tienes permiso para cancelar esta reserva' })
      return
    }

    await prisma.reserva.update({
      where: { id: Number(id) },
      data: { estado: 'cancelada' },
    })

    res.json({ mensaje: 'Reserva cancelada exitosamente' })
  } catch {
    res.status(500).json({ error: 'Error al cancelar reserva' })
  }
}

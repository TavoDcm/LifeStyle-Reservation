import { Request, Response } from 'express'
import prisma from '../prisma'

export const getDisponibilidad = async (req: Request, res: Response): Promise<void> => {
  const { profesionalId, dia } = req.query
  try {
    const filtros: any = {}
    if (profesionalId) filtros.profesionalId = Number(profesionalId)
    if (dia) filtros.diaSemana = dia

    const slots = await prisma.disponibilidad.findMany({
      where: filtros,
      include: { profesional: true },
      orderBy: { horaInicio: 'asc' },
    })
    res.json(slots)
  } catch {
    res.status(500).json({ error: 'Error al obtener disponibilidad' })
  }
}

export const getHorasDisponibles = async (req: Request, res: Response): Promise<void> => {
  const { profesionalId, fecha } = req.query

  if (!profesionalId || !fecha) {
    res.status(400).json({ error: 'profesionalId y fecha son requeridos' })
    return
  }

  try {
    const fechaDate = new Date(fecha as string)
    const dias = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
    const diaSemana = dias[fechaDate.getDay()] as any

    // Slots disponibles del profesional ese día
    const slots = await prisma.disponibilidad.findMany({
      where: {
        profesionalId: Number(profesionalId),
        diaSemana,
        estado: 'disponible',
      },
    })

    // Reservas ya existentes para esa fecha y profesional
    const reservas = await prisma.reserva.findMany({
      where: {
        profesionalId: Number(profesionalId),
        fecha: fechaDate,
        estado: { in: ['pendiente', 'confirmada'] },
      },
    })

    const horasOcupadas = reservas.map(r => r.hora)

    const horasDisponibles = slots
      .map(s => s.horaInicio)
      .filter(h => !horasOcupadas.includes(h))

    res.json({ fecha, diaSemana, horasDisponibles, horasOcupadas })
  } catch {
    res.status(500).json({ error: 'Error al obtener horas disponibles' })
  }
}
import { Router } from 'express'
import { getDisponibilidad, getHorasDisponibles } from '../controllers/disponibilidad.controller'

const router = Router()

router.get('/', getDisponibilidad)
router.get('/horas', getHorasDisponibles)

export default router
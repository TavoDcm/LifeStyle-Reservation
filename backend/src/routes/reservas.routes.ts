import { Router } from 'express'
import { crearReserva, getMisReservas, cancelarReserva } from '../controllers/reservas.controller'
import { verificarToken } from '../middlewares/auth.middleware'

const router = Router()

// Todas las rutas de reservas requieren token
router.post('/', verificarToken, crearReserva)
router.get('/mis-reservas', verificarToken, getMisReservas)
router.patch('/:id/cancelar', verificarToken, cancelarReserva)

export default router
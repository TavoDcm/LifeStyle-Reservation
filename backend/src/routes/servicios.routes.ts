import { Router } from 'express'
import { getServicios, getServicioById } from '../controllers/servicios.controller'

const router = Router()

router.get('/', getServicios)
router.get('/:id', getServicioById)

export default router
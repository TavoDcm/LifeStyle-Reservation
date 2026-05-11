import { Router } from 'express'
import { getResenas, crearResena } from '../controllers/resenas.controller'
import { verificarToken } from '../middlewares/auth.middleware'

const router = Router()

router.get('/', getResenas)                        // público
router.post('/', verificarToken, crearResena)      // requiere token

export default router
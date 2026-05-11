import { Router } from 'express'
import { getProfesionales, getProfesionalesByServicio } from '../controllers/profesionales.controller'

const router = Router()

router.get('/', getProfesionales)
router.get('/servicio/:servicioId', getProfesionalesByServicio)

export default router
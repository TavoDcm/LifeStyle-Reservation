import 'dotenv/config'
import express from 'express'
import cors from 'cors'

import authRoutes from './routes/auth.routes'
import serviciosRoutes from './routes/servicios.routes'
import profesionalesRoutes from './routes/profesionales.routes'
import disponibilidadRoutes from './routes/disponibilidad.routes'
import reservasRoutes from './routes/reservas.routes'
import resenasRoutes from './routes/resenas.routes'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())

// Rutas
app.use('/api/auth', authRoutes)
app.use('/api/servicios', serviciosRoutes)
app.use('/api/profesionales', profesionalesRoutes)
app.use('/api/disponibilidad', disponibilidadRoutes)
app.use('/api/reservas', reservasRoutes)
app.use('/api/resenas', resenasRoutes)

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'LifeStyle Reservation API corriendo ✅' })
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
import 'dotenv/config'
import { PrismaClient } from '../src/generated/prisma'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Insertando datos de prueba...')

  // Categorías
  const salon = await prisma.categoria.create({
    data: { nombre: 'Salón y Spa', descripcion: 'Servicios de belleza y relajación' },
  })

  const gimnasio = await prisma.categoria.create({
    data: { nombre: 'Gimnasio y Fitness', descripcion: 'Entrenamientos y acondicionamiento físico' },
  })

  // Servicios
  const corte = await prisma.servicio.create({
    data: {
      categoriaId: salon.id,
      nombre: 'Corte de Cabello Premium',
      descripcion: 'Corte personalizado con estilista senior',
      duracionMinutos: 45,
      precio: 150,
    },
  })

  const facial = await prisma.servicio.create({
    data: {
      categoriaId: salon.id,
      nombre: 'Tratamiento Facial Hidratante',
      descripcion: 'Limpieza profunda e hidratación facial',
      duracionMinutos: 50,
      precio: 350,
    },
  })

  const entrenamiento = await prisma.servicio.create({
    data: {
      categoriaId: gimnasio.id,
      nombre: 'Sesión de Entrenamiento Personal',
      descripcion: 'Rutina personalizada con coach certificado',
      duracionMinutos: 60,
      precio: 200,
    },
  })

  // Profesionales
  const carlos = await prisma.profesional.create({
    data: { nombre: 'Carlos', apellido: 'Méndez', especialidad: 'Estilista Senior' },
  })

  const ana = await prisma.profesional.create({
    data: { nombre: 'Ana Lucía', apellido: 'Ruiz', especialidad: 'Coach Fitness' },
  })

  const roberto = await prisma.profesional.create({
    data: { nombre: 'Roberto', apellido: 'Estrada', especialidad: 'Terapeuta de Spa' },
  })

  // Relaciones profesional-servicio
  await prisma.profesionalServicio.createMany({
    data: [
      { profesionalId: carlos.id, servicioId: corte.id },
      { profesionalId: roberto.id, servicioId: facial.id },
      { profesionalId: ana.id, servicioId: entrenamiento.id },
    ],
  })

  // Disponibilidad (lunes a viernes, 08:00 - 17:00)
  const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'] as const
  const horas = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  const profesionales = [carlos.id, ana.id, roberto.id]

  for (const profId of profesionales) {
    for (const dia of dias) {
      for (const hora of horas) {
        await prisma.disponibilidad.create({
          data: {
            profesionalId: profId,
            diaSemana: dia,
            horaInicio: hora,
            horaFin: hora.split(':')[0].padStart(2, '0') + ':59',
            estado: 'disponible',
          },
        })
      }
    }
  }

  console.log('✅ Datos insertados correctamente')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
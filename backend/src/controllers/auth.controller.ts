import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../prisma'

export const registro = async (req: Request, res: Response): Promise<void> => {
  const { nombre, apellido, email, password, telefono } = req.body

  if (!nombre || !apellido || !email || !password) {
    res.status(400).json({ error: 'Campos obligatorios: nombre, apellido, email, password' })
    return
  }

  try {
    const existe = await prisma.usuario.findUnique({ where: { email } })
    if (existe) {
      res.status(409).json({ error: 'El email ya está registrado' })
      return
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const usuario = await prisma.usuario.create({
      data: {
        nombre,
        apellido,
        email,
        passwordHash,
        tipo: 'cliente',
        telefono: telefono || null,
      },
    })

    const token = jwt.sign(
      { id: usuario.id, tipo: usuario.tipo },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    )

    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    })
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400).json({ error: 'Email y password son requeridos' })
    return
  }

  try {
    const usuario = await prisma.usuario.findUnique({ where: { email } })

    if (!usuario || !usuario.passwordHash) {
      res.status(401).json({ error: 'Credenciales inválidas' })
      return
    }

    const passwordValido = await bcrypt.compare(password, usuario.passwordHash)
    if (!passwordValido) {
      res.status(401).json({ error: 'Credenciales inválidas' })
      return
    }

    const token = jwt.sign(
      { id: usuario.id, tipo: usuario.tipo },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    )

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    })
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}
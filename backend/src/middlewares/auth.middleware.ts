import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  usuarioId?: number
  tipoUsuario?: string
}

export const verificarToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1] // Bearer <token>

  if (!token) {
    res.status(401).json({ error: 'Token requerido' })
    return
  }

  try {
    const secret = process.env.JWT_SECRET as string
    const decoded = jwt.verify(token, secret) as { id: number; tipo: string }
    req.usuarioId = decoded.id
    req.tipoUsuario = decoded.tipo
    next()
  } catch {
    res.status(403).json({ error: 'Token inválido o expirado' })
  }
}
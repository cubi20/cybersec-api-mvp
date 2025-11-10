import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from '../validators/auth.schema.js';
import { config } from '../config/env.js';

// Demo: usuarios en memoria
const users = [];

export async function register(req, res, next) {
  try {
    const data = registerSchema.parse(req.body);
    const exists = users.find(u => u.email === data.email);
    if (exists) return res.status(409).json({ error: 'Email ya registrado' });
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = { id: users.length + 1, email: data.email, name: data.name, passwordHash };
    users.push(user);
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const data = loginSchema.parse(req.body);
    const user = users.find(u => u.email === data.email);
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });
    const ok = await bcrypt.compare(data.password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });

    const token = jwt.sign({ sub: user.id, email: user.email, name: user.name }, config.jwtSecret, { expiresIn: '2h' });
    res.json({ token });
  } catch (err) {
    next(err);
  }
}
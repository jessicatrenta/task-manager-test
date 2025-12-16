import { Router } from 'express';

const router = Router();

router.post('/register', (req, res) => {
  res.status(201).json({ message: 'User registered successfully' });
});

router.post('/login', (req, res) => {
  res.json({ message: 'User logged in', token: 'mock-jwt-token' });
});

router.post('/refresh', (req, res) => {
  res.json({ message: 'Token refreshed', token: 'new-mock-jwt-token' });
});

router.post('/logout', (req, res) => {
  res.json({ message: 'User logged out' });
});

export default router;

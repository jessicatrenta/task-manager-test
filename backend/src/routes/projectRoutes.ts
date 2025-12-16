import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ message: 'Get all projects' });
});

router.get('/:id', (req, res) => {
  res.json({ message: `Get project ${req.params.id}` });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Project created' });
});

router.put('/:id', (req, res) => {
  res.json({ message: `Update project ${req.params.id}` });
});

router.delete('/:id', (req, res) => {
  res.json({ message: `Delete project ${req.params.id}` });
});

export default router;

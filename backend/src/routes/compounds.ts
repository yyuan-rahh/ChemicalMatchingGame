import { Router } from 'express';
import { getIonicCompounds, getCovalentCompounds } from '../models/compound.js';

const router = Router();

router.get('/ionic', (req, res) => {
  const difficulty = req.query.difficulty as string | undefined;
  const compounds = getIonicCompounds(difficulty);
  res.json(compounds);
});

router.get('/covalent', (req, res) => {
  const difficulty = req.query.difficulty as string | undefined;
  const compounds = getCovalentCompounds(difficulty);
  res.json(compounds);
});

export default router;


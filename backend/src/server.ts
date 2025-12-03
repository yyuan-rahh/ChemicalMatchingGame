import express from 'express';
import cors from 'cors';
import compoundsRouter from './routes/compounds.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/compounds', compoundsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { AppDataSource } from './data-source';
import routes from './routes';

dotenv.config();

async function main(){
  await AppDataSource.initialize();
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', routes);
  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log('Backend started on', port));
}

main().catch(err => { console.error('Error starting app', err); process.exit(1); });

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cron from 'node-cron';

import { matchesRouter } from './routes/matches';
import { CricketService } from './services/cricketService';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize cricket service
const cricketService = new CricketService();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Routes
app.use('/api/matches', matchesRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Cricket Live Scores API is running' });
});

// Schedule data refresh every 30 seconds
cron.schedule('*/30 * * * * *', async () => {
  console.log('Refreshing match data...');
  await cricketService.refreshMatchData();
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Cricket API endpoint: http://localhost:${PORT}/api/matches`);
});
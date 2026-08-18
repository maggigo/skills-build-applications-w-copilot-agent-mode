import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import db from './config/database';
import { User } from './models/User';
import { Team } from './models/Team';
import { Activity } from './models/Activity';
import { Leaderboard } from './models/Leaderboard';
import { Workout } from './models/Workout';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// CORS configuration for Codespaces
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    baseUrl
  });
});

// Route handlers
app.use('/api/users', (req: Request, res: Response) => {
  res.json({ message: 'Users endpoint' });
});

app.use('/api/teams', (req: Request, res: Response) => {
  res.json({ message: 'Teams endpoint' });
});

app.use('/api/activities', (req: Request, res: Response) => {
  res.json({ message: 'Activities endpoint' });
});

app.use('/api/leaderboard', (req: Request, res: Response) => {
  res.json({ message: 'Leaderboard endpoint' });
});

app.use('/api/workouts', (req: Request, res: Response) => {
  res.json({ message: 'Workouts endpoint' });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running at ${baseUrl}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

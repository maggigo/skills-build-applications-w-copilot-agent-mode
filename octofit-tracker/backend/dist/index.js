import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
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
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        baseUrl
    });
});
// Route handlers
app.use('/api/users', (req, res) => {
    res.json({ message: 'Users endpoint' });
});
app.use('/api/teams', (req, res) => {
    res.json({ message: 'Teams endpoint' });
});
app.use('/api/activities', (req, res) => {
    res.json({ message: 'Activities endpoint' });
});
app.use('/api/leaderboard', (req, res) => {
    res.json({ message: 'Leaderboard endpoint' });
});
app.use('/api/workouts', (req, res) => {
    res.json({ message: 'Workouts endpoint' });
});
// Start server
app.listen(port, () => {
    console.log(`🚀 Server is running at ${baseUrl}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

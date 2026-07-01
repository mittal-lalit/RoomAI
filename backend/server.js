require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const errorHandler = require('./middleware/error.middleware');
const paymentController = require('./controllers/payment.controller');

const authRoutes = require('./routes/auth.routes');
const projectRoutes = require('./routes/project.routes');
const generationRoutes = require('./routes/generation.routes');
const styleRoutes = require('./routes/style.routes');
const creditRoutes = require('./routes/credit.routes');
const paymentRoutes = require('./routes/payment.routes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Stripe webhook needs the raw body — must be registered BEFORE express.json()
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), paymentController.webhook);

app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/generations', generationRoutes);
app.use('/api/styles', styleRoutes);
app.use('/api/credits', creditRoutes);
app.use('/api/payments', paymentRoutes);

app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`RoomAI backend running on port ${PORT}`));

// src/app.ts
import express from 'express';
import cors from 'cors';
import stockRoutes from './modules/stock/stock.routes';
import rdnRoutes from './modules/rdn/rdn.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/stocks', stockRoutes);
app.use('/api/v1/rdns', rdnRoutes);

// Global Error Handler bisa ditambahkan di sini
export default app;

import express from 'express';
import studentRoutes from './modules/student/student.routes.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.use('/api/students', studentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

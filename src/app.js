import express from 'express';
import studentRoutes from './modules/student/student.routes.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode}`);
  });
  next();
});

app.get('/', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student App</title>
  </head>
  <body>
    <h1>Welcome to Student App</h1>
    <p><a href="/api/students">View Students API</a></p>
  </body>
</html>`);
});

app.use('/api/students', studentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

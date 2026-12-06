import 'dotenv/config';

const port = Number(process.env.PORT) || 3000;

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${process.env.PORT}"`);
}

export const env = Object.freeze({
  port,
  nodeEnv: process.env.NODE_ENV || 'development',
});

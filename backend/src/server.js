import dotenv from 'dotenv';

// CRITICAL: Load env vars FIRST, before any imports that depend on them
dotenv.config();

console.log(`[SERVER] GEMINI_API_KEY: ${process.env.GEMINI_API_KEY ? 'YES' : 'NO'}`);
console.log(`[SERVER] FIRECRAWL_API_KEY: ${process.env.FIRECRAWL_API_KEY ? 'YES' : 'NO'}`);

import app from './app.js';
import { connectDB } from '../config/database.js';

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Connect to MongoDB
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT} in ${NODE_ENV} mode`);
  });
}).catch((error) => {
  console.error('❌ Failed to connect to database:', error);
  process.exit(1);
});

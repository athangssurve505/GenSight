import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  createAnalysis,
  getUserAnalyses,
  getAnalysis,
  getStatistics,
  deleteAnalysis
} from '../controllers/geoController.js';

const router = express.Router();

/**
 * All GEO routes require authentication
 */
router.use(authenticate);

/**
 * Analysis endpoints
 */
router.post('/analyze', createAnalysis);
router.get('/analyses', getUserAnalyses);
router.get('/analyses/:id', getAnalysis);
router.delete('/analyses/:id', deleteAnalysis);

/**
 * Statistics endpoints
 */
router.get('/statistics', getStatistics);

export default router;

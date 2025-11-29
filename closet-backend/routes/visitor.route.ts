// Import necessary modules from their respective files
import express from 'express';
import { countVisitor } from '../controllers/index.js';

// countVisitor
// Initialize a new router
const router = express.Router();
router.post('/', countVisitor);

// router.post(countVisitor);

// Export the router
export default router;

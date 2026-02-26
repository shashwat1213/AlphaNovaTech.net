import asyncHandler from '../utils/asyncHandler.js';
import pool from '../config/database.js';

/**
 * @desc    Health check endpoint
 * @route   GET /api/health
 * @access  Public
 */
export const healthCheck = asyncHandler(async (req, res) => {
  // Check database connection
  let dbStatus = 'disconnected';
  try {
    await pool.query('SELECT 1');
    dbStatus = 'connected';
  } catch (error) {
    console.error('Database health check failed:', error.message);
  }

  const healthData = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: dbStatus,
  };

  res.status(200).json({
    success: true,
    data: healthData,
    message: 'Server is running',
  });
});

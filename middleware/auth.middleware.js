const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env.config');

function authenticateMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // 1. Check header existence
  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing' });
  }

  // 2. Validate Bearer format
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Invalid authorization format' });
  }

  const token = parts[1];

  try {
    // 3. Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // 4. Attach user payload
    req.user = decoded; // { id, role }

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}

module.exports = authenticateMiddleware ;

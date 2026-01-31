import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'a26397f91e6afa0679b87dc95a719b8e';

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    console.log(`[AUTH MIDDLEWARE] Authorization header: ${authHeader ? 'Present' : 'MISSING'}`);

    if (!token) {
      console.warn(`[AUTH MIDDLEWARE] No token found in header`);
      return res.status(401).json({ error: 'No token provided' });
    }

    console.log(`[AUTH MIDDLEWARE] Token received: ${token.substring(0, 20)}...`);
    console.log(`[AUTH MIDDLEWARE] Using JWT_SECRET: ${JWT_SECRET.substring(0, 10)}...`);

    const decoded = jwt.verify(token, JWT_SECRET);
    console.log(`[AUTH MIDDLEWARE] Token verified successfully for user: ${decoded.userId}`);
    
    req.userId = decoded.userId;
    next();
  } catch (error) {
    console.error(`[AUTH MIDDLEWARE] Token verification failed:`, error.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const authorize = (req, res, next) => {
  if (!req.userId) {
    console.warn(`[AUTH MIDDLEWARE] No userId in request`);
    return res.status(403).json({ error: 'User not authenticated' });
  }
  next();
};


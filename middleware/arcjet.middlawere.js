import e from 'express';
import aj from '../config/arcjet.js';

const arcjetMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req, { requested: 1 });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        console.log(`Rate limited request from ${req.ip}`);
        return res.status(429).json({
          error: 'Too many requests. Please try again later.',
        });
      }

      if (decision.reason.isBot()) {
        console.log(`Blocked bot request from ${req.ip}`);
        return res.status(403).json({
          error: 'Access denied. Bot traffic is not allowed.',
        });
      }

      return res.status(403).json({
        error: 'Access denied. Your request has been blocked.',
      });
    }

    next();
  } catch (error) {
    console.log(`Arcjet middleware error: ${error}`);
    next(error);
  }
};

export default arcjetMiddleware;

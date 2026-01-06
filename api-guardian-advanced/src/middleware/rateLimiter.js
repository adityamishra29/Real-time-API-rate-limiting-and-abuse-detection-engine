
module.exports = redis => async (req, res, next) => {
  const key = `rate:${req.ip}:${req.path}`;
  const limit = 60;
  const ttl = 60;

  const current = await redis.incr(key);
  if (current === 1) await redis.expire(key, ttl);
  if (current > limit) return res.status(429).json({ error: 'Rate limit exceeded' });

  next();
};

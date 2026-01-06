
module.exports = redis => async (req, res, next) => {
  const scoreKey = `abuse:score:${req.ip}`;
  let score = await redis.incr(scoreKey);
  if (score === 1) await redis.expire(scoreKey, 600);

  if (score > 200) {
    await redis.set(`blocked:${req.ip}`, 1, 'EX', 3600);
    return res.status(403).json({ error: 'IP blocked due to abuse' });
  }

  const blocked = await redis.get(`blocked:${req.ip}`);
  if (blocked) return res.status(403).json({ error: 'IP temporarily blocked' });

  next();
};

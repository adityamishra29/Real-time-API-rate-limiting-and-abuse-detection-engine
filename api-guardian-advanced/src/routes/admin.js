
const express = require('express');

module.exports = redis => {
  const router = express.Router();

  router.get('/blocked', async (_, res) => {
    const keys = await redis.keys('blocked:*');
    res.json({ blockedIPs: keys.map(k => k.split(':')[1]) });
  });

  router.get('/stats/:ip', async (req, res) => {
    const score = await redis.get(`abuse:score:${req.params.ip}`);
    res.json({ ip: req.params.ip, score: score || 0 });
  });

  return router;
};


const express = require('express');
const Redis = require('ioredis');
const rateLimiter = require('./src/middleware/rateLimiter');
const abuseDetector = require('./src/middleware/abuseDetector');
const adminRoutes = require('./src/routes/admin');

const app = express();
const redis = new Redis({ host: 'redis', port: 6379 });

app.use(express.json());
app.use(rateLimiter(redis));
app.use(abuseDetector(redis));

app.get('/api/data', (req, res) => {
  res.json({ status: 'success', data: 'Protected data access granted' });
});

app.use('/admin', adminRoutes(redis));
app.listen(3000, () => console.log('API Guardian running on 3000'));

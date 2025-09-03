const cacheData = (expireTime = 3600) => {
  return async (req, res, next) => {
    if (req.method !== 'GET') return next();

    const cacheKey = `students:${req.originalUrl}`;
    try {
      const cachedData = await redisClient.get(cacheKey);
      if (cachedData) {
        console.log(`Cache hit for ${cacheKey}`);
        return res.json(JSON.parse(cachedData));
      }

      console.log(`Cache miss for ${cacheKey}`);
      res.originalJson = res.json;
      res.json = function (data) {
        redisClient.set(cacheKey, JSON.stringify(data), { EX: expireTime })
          .catch(err => console.error('Redis cache error:', err));
        return res.originalJson(data);
      };
      next();
    } catch (err) {
      console.error('Cache middleware error:', err);
      next();
    }
  };
};

module.exports = cacheData;

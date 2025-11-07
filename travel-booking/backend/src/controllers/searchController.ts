import { Request, Response } from 'express';
import { createClient } from 'redis';

// ✅ Proper Redis v4+ setup
const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redisClient.on('error', (err) => console.error('Redis Client Error:', err));

// connect asynchronously
(async () => {
  try {
    await redisClient.connect();
    console.log('✅ Redis connected');
  } catch (err) {
    console.error('❌ Redis connection failed:', err);
  }
})();

export async function searchFlights(req: Request, res: Response) {
  const { from, to, date } = req.query as any;
  const key = `flights:${from}:${to}:${date}`;

  try {
    const cached = await redisClient.get(key);
    if (cached) {
      console.log('📦 Cache hit for', key);
      return res.json(JSON.parse(cached));
    }

    // ✈️ STUB DATA — replace with provider API later
    const sample = {
      offers: [
        {
          id: 'f1',
          airline: 'AI',
          flightNumber: 'AI-101',
          origin: from,
          destination: to,
          departure: `${date}T08:00`,
          arrival: `${date}T10:00`,
          price: { total: 5000, currency: 'INR' },
        },
      ],
    };

    // cache for 60 seconds
    await redisClient.setEx(key, 60, JSON.stringify(sample));
    console.log('💾 Cached data for', key);

    return res.json(sample);
  } catch (error) {
    console.error('Error in searchFlights:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

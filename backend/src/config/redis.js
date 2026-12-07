// day3

// const {createClient} = require('redis');

// const redisClient = createClient({
//     username: 'default',
//     password: process.env.REDIS_PASS,
//     socket: {
//         host: 'sandalwood-aromatic-effective-65946.db.redis.io',
//         port: 16966,
//     }
// });

// redisClient.on('error', (err) => {
//     console.log('❌ Redis Client Error:', err);
// });

// redisClient.on('connect', () => {
//     console.log('✅ Redis Connected Successfully');
// });


// module.exports = redisClient;

const { createClient } = require('redis');

const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.log('❌ Redis Client Error:', err));
redisClient.on('connect', () => console.log('✅ Redis Connected Successfully'));

module.exports = redisClient;
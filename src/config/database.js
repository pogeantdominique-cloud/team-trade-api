const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'teamtrade',
    password: 'sunnylola',
    port: 5432,
});

pool.on('connect', () => {
    console.log('Connecte a PostgreSQL');
});

module.exports = pool;
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',       // tu usuario
  password: '5123', // tu contraseña
  database: 'imc_app', // tu base de datos
  port: 5432
});

(async () => {
  try {
    const res = await pool.query('SELECT NOW() AS fecha_actual');
    console.log('✅ Conexión exitosa a PostgreSQL');
    console.log('Fecha y hora desde la BD:', res.rows[0].fecha_actual);
  } catch (err) {
    console.error('❌ Error conectando a PostgreSQL:', err.message);
  } finally {
    await pool.end();
  }
})();

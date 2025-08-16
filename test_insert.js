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
    // Insertar paciente de prueba
    const cedula = '1234567890';
    const nombre = 'Juan';
    const apellido = 'Pérez';
    const edad = 30;
    const peso = 75.5; // kg
    const altura = 1.75; // metros
    const genero = 'M';

    await pool.query(
      `INSERT INTO pacientes (cedula, nombre, apellido, edad, peso, altura, genero)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [cedula, nombre, apellido, edad, peso, altura, genero]
    );

    console.log('✅ Paciente insertado correctamente.');

    // Consultar para ver si el IMC se calculó
    const res = await pool.query('SELECT * FROM pacientes WHERE cedula = $1', [cedula]);
    console.log('📄 Registro insertado:', res.rows[0]);

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await pool.end();
  }
})();

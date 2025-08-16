require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir la carpeta "public"
app.use(express.static('public'));

// Configurar conexión PostgreSQL
const pool = new Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  port: process.env.PGPORT
});

// Ruta para mostrar datos
app.get('/pacientes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM pacientes');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al obtener pacientes');
  }
});


// Ruta para insertar datos
app.post('/pacientes', async (req, res) => {
  try {
    const { cedula, nombre, apellido, edad, peso, altura, genero } = req.body;
    await pool.query(
      'INSERT INTO pacientes (cedula, nombre, apellido, edad, peso, altura, genero) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [cedula, nombre, apellido, edad, peso, altura, genero]
    );
    res.send('Paciente registrado con éxito');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al registrar paciente');
  }
});

// Ruta para calcular IMC
app.get('/pacientes/imc', async (req, res) => {
  try {
    const result = await pool.query('SELECT *, (peso / (altura * altura)) AS imc FROM pacientes');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al calcular IMC');
  }
});

  app.get('/pacientes', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM pacientes ORDER BY nombre ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error al obtener pacientes');
    }
});


app.listen(3000, () => {
  console.log('Servidor escuchando en puerto 3000');
});

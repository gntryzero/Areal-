const express = require('express');
const { Pool } = require('pg');
const app = express();
app.use(express.json());

const pool = new Pool({ connectionString: 'postgres://postgres:postgres@localhost:5432/postgres' });

app.get('/', (req, res) => {
    res.send('Сервер успешно работает! База данных пока не подключена.');
});

// --- ОРГАНИЗАЦИИ ---
app.post('/organizations', async (req, res) => {
    try {
        const r = await pool.query('INSERT INTO organizations (name) VALUES ($1) RETURNING *', [req.body.name]);
        res.json(r.rows[0]);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.get('/organizations', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM organizations');
        res.json(r.rows);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.put('/organizations/:id', async (req, res) => {
    try {
        const r = await pool.query('UPDATE organizations SET name=$1 WHERE id=$2 RETURNING *', [req.body.name, req.params.id]);
        res.json(r.rows[0]);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.delete('/organizations/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM organizations WHERE id=$1', [req.params.id]);
        res.json({message: 'Удалено'});
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

// --- ОТДЕЛЫ ---
app.post('/departments', async (req, res) => {
    try {
        const r = await pool.query('INSERT INTO departments (name, organization_id) VALUES ($1, $2) RETURNING *', [req.body.name, req.body.organization_id]);
        res.json(r.rows[0]);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.get('/departments', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM departments');
        res.json(r.rows);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

// --- ДОЛЖНОСТИ ---
app.post('/positions', async (req, res) => {
    try {
        const r = await pool.query('INSERT INTO positions (name, department_id) VALUES ($1, $2) RETURNING *', [req.body.name, req.body.department_id]);
        res.json(r.rows[0]);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.get('/positions', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM positions');
        res.json(r.rows);
    } catch (err) { res.status(500).json({ error: "Ошибка БД: " + err.message }); }
});

app.listen(3000, () => console.log('Сервер работает на порту 3000'));

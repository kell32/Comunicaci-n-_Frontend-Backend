const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Base de datos temporal en memoria
let media = [
    { title: 'Inception', type: 'Película' },
    { title: 'The Boys', type: 'Serie' }
];

// Endpoint GET para listar
app.get('/api/media', (req, res) => {
    res.json(media);
});

// Endpoint POST para agregar
app.post('/api/media', (req, res) => {
    media.push(req.body);
    res.status(201).json(req.body);
});

app.listen(port, () => {
    console.log(`Backend escuchando en puerto ${port}`);
});
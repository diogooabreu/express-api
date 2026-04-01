const express = require('express');
const crypto = require('node:crypto');

const app = express();
app.use(express.json());

let usuarios = [
    { id: crypto.randomUUID(), nome: "Alan Turing" },
    { id: crypto.randomUUID(), nome: "Ada Lovelace" }
];

const validateUser = (req, res, next) => {
    const { nome } = req.body;
    if (!nome || typeof nome !== 'string') {
        return res.status(400).json({ error: "O campo 'nome' é obrigatório e deve ser uma string." });
    }
    next();
};

app.get('/', (req, res) => {
    res.send('Api Running');
});

// GET: List all users
app.get('/usuarios', (req, res) => {
    res.status(200).json(usuarios);
});

// POST: Create a new user
app.post('/usuarios', validateUser, (req, res) => {
    const newUser = {
        id: crypto.randomUUID(),
        nome: req.body.nome
    };
    usuarios.push(newUser);
    res.status(201).json(newUser);
});

// PUT: Update user by ID
app.put('/usuarios/:id', validateUser, (req, res) => {
    const { id } = req.params;
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Usuário não encontrado." });
    }

    usuarios[index].nome = req.body.nome;
    res.status(200).json(usuarios[index]);
});

// DELETE: Remove user by ID
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = usuarios.length;
    
    usuarios = usuarios.filter(u => u.id !== id);

    if (usuarios.length === initialLength) {
        return res.status(404).json({ error: "Usuário não encontrado." });
    }

    res.status(204).send();
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Running API on http://localhost:${3000}`);
});

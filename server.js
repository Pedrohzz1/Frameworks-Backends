// server.js
const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/status', (req, res) => {
  res.send('Servidor está funcionando!');
});

app.post('/status', (req, res) => {
  const { bluetooth } = req.body;
  if (bluetooth) {
    console.log('Status do Bluetooth recebido:', bluetooth);
    res.json({ mensagem: `Status Bluetooth recebido: ${bluetooth}` });
  } else {
    res.status(400).json({ mensagem: 'Campo "bluetooth" ausente' });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});



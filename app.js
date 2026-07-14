const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Aplikasi Node.js Berhasil!'));
app.listen(3000, () => console.log('Jalan di port 3000'));

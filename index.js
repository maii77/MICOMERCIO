const express = require('express');
const hbs = require('hbs');
const mongoose = require('mongoose');

const app = express();

app.set('view engine', 'hbs');

app.set('views', __dirname + '/views');

mongoose.connect('mongodb://127.0.0.1:27017/micomercio')
.then(() => console.log('Conectado a la base de datos'))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.render('home');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
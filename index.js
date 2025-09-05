const express = require('express');

const ejs = require('ejs'); //interfaces

const http = require('http');

const path = require('path');

const sokcetIO = require('socket.io');

const app = express();

const server = http.createServer(app);

app.use(express.static(path.join(__dirname, 'public')));

app.set('views', (path.join(__dirname, 'public')));

app.engine('html', ejs.renderFile);

app.use('/', (req, res) => {
    res.render('index.html');
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});


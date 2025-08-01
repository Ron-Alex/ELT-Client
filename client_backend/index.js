"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express = require('express');
var cors = require('cors');
var app = express();
var port = 3000;
app.use(cors());
var db = require('knex')({
    client: 'pg',
    connection: {
        host: '127.0.0.1',
        user: 'postgres',
        password: '12345',
        database: 'scribbler'
    },
    ssl: {
        rejectUnauthorized: false
    }
});
app.get('/', function (req, res) {
    res.send('AMOGUS');
});
app.listen(port, function () {
    console.log("Example app listening on port ".concat(port));
});

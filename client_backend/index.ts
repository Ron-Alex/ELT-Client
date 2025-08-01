const express = require('express');
const cors = require('cors');
import { Request, Response } from "express";

import fs from 'node:fs/promises';
import path from "node:path";


const app = express();
const port = 3000;

app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));


const db = require('knex')({
    client: 'pg',
    connection: {
        host: '127.0.0.1',
        user: 'postgres',
        password: '12345',
        database: 'news_aggregator'
    },
    ssl: {
        rejectUnauthorized: false
    }
});

const mainFilePath = path.join("..", "elt-news-front", "dist")
app.use(express.static(mainFilePath));
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.status(200).sendFile(path.resolve(mainFilePath, "index.html"));
})

app.get('/news', async (req: Request, res: Response) => {
  const articles = await db.select('*').from("articles").orderBy('id', 'desc');
  res.status(200).send(articles);

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
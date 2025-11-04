
require('dotenv').config();

const express = require('express');

const app =  express();


app.get('/', (req, res) => {
    res.send('Hello nandani')
})

app.get('/search', (req, res) => {
    res.send('hello I am student in b.tech and i am frontend developer')
})

app.get('/login', (req, res) => {
    res.send('<h1> Nandani Chakrawarty login successfully congratualation!!!')
})
app.listen(process.env.PORT, () => {
    console.log('listening on port 4000')
})
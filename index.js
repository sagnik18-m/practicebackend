const express = require('express')
require('dotenv').config()

const app = express()



app.get('/',(req, res) => {
    res.send('Hello World!')
})

app.get('/twitter',(req, res) => {
    res.send('sagnikmfnjf')
})

app.get('/login' , (req, res) => {
    res.send('<h1>please login chai or code</h1>')
})


app.get('/study' , (req, res) => {
    res.send('Study from Chai or code')
})


app.listen(process.env.PORT, () => {
    console.log(`App listning on port ${port}`)
})

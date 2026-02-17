const express = require('express')

const app = express()

app.use(express.json())

app.get('/', (req,res)=>{
    res.send('Hello World')
})

const registerRoutes = require('./routes/registerRoutes');

app.use('/', registerRoutes)

const port = 3000
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})

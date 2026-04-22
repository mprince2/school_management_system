const express = require('express');
const dotenv = require('dotenv')
dotenv.config();
const studentroute = require('./routes/index');
const app = express();

app.get('/health', (req, res) => {
    console.log('hello');
    
    res.send('App is running')
})
app.use(express.json());
app.use('/api', studentroute);
 
const port = process.env.PORT;
 
app.listen(port, ()=>{
    console.log(`server is running on http://localhost:${port}`);
})
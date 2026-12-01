const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const path = require('path');
const mongoose = require('mongoose');
const result =  dotenv.config({ path: path.join(__dirname, '.env'), quiet:true })
const port = process.env.PORT || 5000;

const authRoutes = require('./routes/authRoutes')
const cartRoutes = require('./routes/cartRoutes')




const server   = express();

server.use(cors());
server.use(express.json()) // so the server can read JSON request bodies

// routes

server.use('/api/auth', authRoutes);
server.use('/api/', cartRoutes);

mongoose.connect(process.env.MONGODB_URI).then(()=>{console.log('connection to DB successful');
    server.listen(port, ()=>{
    console.log(`server listening at ${port}`)
})}).catch(()=>console.log('connection refused'));

server.get('/',(req,res)=>{
    console.log('request received on home route ')
    res.status(200).send('welcome home')
})





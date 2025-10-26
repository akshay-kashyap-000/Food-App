//start server

// import app from '../backend/src/app.js'
require('dotenv').config();
const app = require('../backend/src/app.js');
const connectDB  = require('./src/db/db.js');
// import connectDB from './src/db/db.js';


connectDB();

app.listen(3000,()=>{
    console.log("server is running on port 3000");
    
})
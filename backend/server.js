const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require ("dotenv").config()

const app= express()

app.use(cors());
app.use(express.json());
app.use('/api/tasks',require('./routes/taskRoutes'))

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("db connected");
    app.listen(5000,()=> console.log("server running")); 
}).catch(err=> console.log(err));
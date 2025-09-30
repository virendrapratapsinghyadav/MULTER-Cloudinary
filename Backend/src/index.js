const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 8080;
const cors = require('cors');
const bodyParser = require('body-parser');
const {ConnectDB} = require('./DB/db.js');
const imageRoutes = require('./routes/imageRoutes.js')


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));



ConnectDB()
.then(()=>{
    console.log('Database connected succesfully');
})
.catch(()=>{
    console.log("Failed to connect the Database");
})
app.get('/',(req, res)=>{
    res.send("something..")
})


app.use('/api/images', imageRoutes)


app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
});
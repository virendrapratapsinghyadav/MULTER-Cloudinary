const mongoose = require('mongoose');
const {DB_NAME} = require('../constants.js');

const ConnectDB = async ()=>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log(`\n MongoDb connected !! DB host : ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("mongodb connection error ", error);
        process.exit(1)
    }
}

module.exports = {ConnectDB}
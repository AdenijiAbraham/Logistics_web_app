const mongoose = require('mongoose');

const uri = ("mongodb+srv://sjsoftech:sjsoftech914737@cluster0.6li57.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
const connectDB = async() =>{
    try {
        await mongoose.connect(uri)
        .then(()=>{console.log('DB connected')})
        .catch((err)=>{console.log(err)})
    } catch (error) {
        console.log('Db is not connected error occured', error)
    }
}

module.exports = connectDB;
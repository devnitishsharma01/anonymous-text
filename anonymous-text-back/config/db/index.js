// mongoose db connections
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config()
const connectDB = async () => {
    try {
        await mongoose.connect(`mongodb+srv://nitishsharma01:Niswa123@cluster0.twriq2b.mongodb.net/`);
        console.log("Db connection Successfully!")

    } catch (e) {
        console.log("Db connection Error!",e)
    }
}

module.exports = connectDB

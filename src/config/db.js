const mongoose = require('mongoose');

const connectDB = async (uri) => {
    try {
        await mongoose.connect(uri).then(() => {
            console.log("DB Connected")
        })
    } catch (error) {
        console.error(error.message);
        // process.exit(1)
    }

}

module.exports = connectDB;
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    Name: String,
    Email: String,
    Age: Number
})

const UserModel = mongoose.model("users", userSchema)
module.exports = UserModel

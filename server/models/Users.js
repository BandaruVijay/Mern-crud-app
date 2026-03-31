const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    Name: String,
    Email: String,
    Age: Number
})

const UserModel = mongoose.model('User', UserSchema)

module.exports = UserModel
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const UserModel = require('./models/Users');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/crud')

app.get('/', (req, res) => {
    UserModel.find({})
        .then((users) => res.json(users))
        .catch((err) => res.json(err))
})

app.get('/getUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findById({_id: id})
        .then((user) => res.json(user))
        .catch((err) => res.status(500).json(err))
})

app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findByIdAndUpdate(
        { _id: id },
        { Name: req.body.Name, Email: req.body.Email, Age: req.body.Age },
        { new: true }
    )
        .then((user) => res.json(user))
        .catch((err) => res.status(500).json(err))
})

app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id
    UserModel.findByIdAndDelete({ _id: id })
        .then(res => res.json(res))
        .catch(err => res.json(err))
})

app.post('/createUser', (req, res) => {
    UserModel.create(req.body)
        .then((user) => res.json(user))
        .catch((err) => res.status(500).json(err))
})

app.listen(3001, () => {
    console.log('Server is running')  
})

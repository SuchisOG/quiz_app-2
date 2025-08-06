const mongoose = require('mongoose');
const { options } = require('../routes/questionRoutes');


const questionSchema = new mongoose.Schema({
    question: String,
    options:{String},
    correctAnswer: Number
});

module.exprets = mongoose.model('Question', questionSchema);
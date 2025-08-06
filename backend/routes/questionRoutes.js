const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

router.get('/',async (requestAnimationFrame, res ) => {
    try{
        const questions = await Question.find();
        res.json(questions);
    }catch (err) {
            res.status(500).json({message: err.message});
        }
    
});

router.post('/', async (req, res) => {
    const {questions, option, correctAnswer } = req.body;
    try{
        const newQustion = new Question({ questions, options, correctAnswer});
        await newQustion.save();
        res.status(201).json({ message: "Qustion added!" });
    }catch {err} {
        res.status(400).json({message: err.message});
    }
});

module.exports = router;
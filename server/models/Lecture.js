const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    id: { type: String, required: true },
    text: { type: String, required: true },
    options: { type: [String], required: true },
    correctAnswer: { type: Number, required: true }
}, { _id: false });

const LectureSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    questions: { type: [QuestionSchema], default: [] }
}, { timestamps: true });

module.exports.Lecture = mongoose.model('Lecture', LectureSchema);



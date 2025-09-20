const mongoose = require('mongoose');

const LectureRefSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true }
}, { _id: false });

const SubjectSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    lectures: { type: [LectureRefSchema], default: [] }
}, { _id: false });

const ModuleSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    subjects: { type: [SubjectSchema], default: [] }
}, { _id: false });

const YearSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    icon: { type: String },
    modules: { type: [ModuleSchema], default: [] }
}, { timestamps: true });

module.exports.Year = mongoose.model('Year', YearSchema);



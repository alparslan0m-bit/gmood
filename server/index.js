const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const { Year } = require('./models/Year');
const { Lecture } = require('./models/Lecture');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mcq_app';

mongoose.connect(MONGODB_URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
});

// Routes
app.get('/api/years', async (req, res) => {
    try {
        const years = await Year.find({}).lean();
        res.json(years);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch years' });
    }
});

app.get('/api/lectures/:lectureId', async (req, res) => {
    try {
        const lecture = await Lecture.findOne({ id: req.params.lectureId }).lean();
        if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
        res.json(lecture);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch lecture' });
    }
});


// Admin APIs (no auth; for local use)
app.get('/api/admin/years', async (req, res) => {
    try {
        const years = await Year.find({}).lean();
        res.json(years);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch years' });
    }
});

app.get('/api/admin/lectures', async (req, res) => {
    try {
        const lectures = await Lecture.find({}).lean();
        res.json(lectures);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch lectures' });
    }
});

app.post('/api/admin/lectures', async (req, res) => {
    try {
        const { id, name, questions } = req.body;
        const lecture = await Lecture.create({ id, name, questions: questions || [] });
        res.status(201).json(lecture);
    } catch (err) {
        res.status(400).json({ error: 'Failed to create lecture', details: err.message });
    }
});

app.put('/api/admin/lectures/:lectureId', async (req, res) => {
    try {
        const { name, questions } = req.body;
        const lecture = await Lecture.findOneAndUpdate(
            { id: req.params.lectureId },
            { $set: { name, questions } },
            { new: true }
        ).lean();
        if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
        res.json(lecture);
    } catch (err) {
        res.status(400).json({ error: 'Failed to update lecture', details: err.message });
    }
});

app.delete('/api/admin/lectures/:lectureId', async (req, res) => {
    try {
        const result = await Lecture.deleteOne({ id: req.params.lectureId });
        res.json({ deletedCount: result.deletedCount });
    } catch (err) {
        res.status(400).json({ error: 'Failed to delete lecture', details: err.message });
    }
});

// Create a module under a year
app.post('/api/admin/years/:yearId/modules', async (req, res) => {
    try {
        const { yearId } = req.params;
        const { id, name } = req.body;
        if (!id || !name) return res.status(400).json({ error: 'id and name are required' });
        const year = await Year.findOne({ id: yearId });
        if (!year) return res.status(404).json({ error: 'Year not found' });
        year.modules = year.modules || [];
        if (year.modules.find(m => m.id === id)) return res.status(409).json({ error: 'Module id already exists' });
        year.modules.push({ id, name, subjects: [] });
        await year.save();
        res.status(201).json({ ok: true });
    } catch (err) {
        res.status(400).json({ error: 'Failed to create module', details: err.message });
    }
});

// Create a subject under a module
app.post('/api/admin/years/:yearId/modules/:moduleId/subjects', async (req, res) => {
    try {
        const { yearId, moduleId } = req.params;
        const { id, name } = req.body;
        if (!id || !name) return res.status(400).json({ error: 'id and name are required' });
        const year = await Year.findOne({ id: yearId });
        if (!year) return res.status(404).json({ error: 'Year not found' });
        const moduleObj = (year.modules || []).find(m => m.id === moduleId);
        if (!moduleObj) return res.status(404).json({ error: 'Module not found' });
        moduleObj.subjects = moduleObj.subjects || [];
        if (moduleObj.subjects.find(s => s.id === id)) return res.status(409).json({ error: 'Subject id already exists' });
        moduleObj.subjects.push({ id, name, lectures: [] });
        await year.save();
        res.status(201).json({ ok: true });
    } catch (err) {
        res.status(400).json({ error: 'Failed to create subject', details: err.message });
    }
});

// Attach a lecture reference to a subject
app.post('/api/admin/subjects/:yearId/:moduleId/:subjectId/lectures', async (req, res) => {
    try {
        const { yearId, moduleId, subjectId } = req.params;
        const { lectureId, lectureName } = req.body;
        const year = await Year.findOne({ id: yearId });
        if (!year) return res.status(404).json({ error: 'Year not found' });
        const moduleObj = (year.modules || []).find(m => m.id === moduleId);
        if (!moduleObj) return res.status(404).json({ error: 'Module not found' });
        const subject = (moduleObj.subjects || []).find(s => s.id === subjectId);
        if (!subject) return res.status(404).json({ error: 'Subject not found' });
        subject.lectures = subject.lectures || [];
        if (!subject.lectures.find(l => l.id === lectureId)) {
            subject.lectures.push({ id: lectureId, name: lectureName });
        }
        await year.save();
        res.json({ ok: true });
    } catch (err) {
        res.status(400).json({ error: 'Failed to attach lecture', details: err.message });
    }
});

// Detach lecture reference from a subject
app.delete('/api/admin/subjects/:yearId/:moduleId/:subjectId/lectures/:lectureId', async (req, res) => {
    try {
        const { yearId, moduleId, subjectId, lectureId } = req.params;
        const year = await Year.findOne({ id: yearId });
        if (!year) return res.status(404).json({ error: 'Year not found' });
        const moduleObj = (year.modules || []).find(m => m.id === moduleId);
        if (!moduleObj) return res.status(404).json({ error: 'Module not found' });
        const subject = (moduleObj.subjects || []).find(s => s.id === subjectId);
        if (!subject) return res.status(404).json({ error: 'Subject not found' });
        subject.lectures = (subject.lectures || []).filter(l => l.id !== lectureId);
        await year.save();
        res.json({ ok: true });
    } catch (err) {
        res.status(400).json({ error: 'Failed to detach lecture', details: err.message });
    }
});

// Serve static frontend from project root
const staticRoot = path.join(__dirname, '..');
app.use('/', express.static(staticRoot));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});



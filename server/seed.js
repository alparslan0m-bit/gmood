const path = require('path');
const fs = require('fs-extra');
const mongoose = require('mongoose');
require('dotenv').config();

const { Year } = require('./models/Year');
const { Lecture } = require('./models/Lecture');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mcq_app';

async function seed() {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    try {
        // Clear old data
        await Year.deleteMany({});
        await Lecture.deleteMany({});

        // Build Years/Modules/Subjects/Lectures structure from seed JSON
        const appDataPath = path.join(__dirname, 'seed', 'hierarchy.json');
        const appData = await fs.readJson(appDataPath);

        // Clean up lecture references (remove any path properties)
        for (const year of appData.years) {
            for (const moduleObj of (year.modules || [])) {
                for (const subject of (moduleObj.subjects || [])) {
                    if (subject.lectures) {
                        subject.lectures = subject.lectures.map(lecture => ({
                            id: lecture.id,
                            name: lecture.name
                        }));
                    }
                }
            }
        }

        // Note: Lecture data is now managed through the admin panel
        // No need to load from JSON files as data is stored in MongoDB

        // Insert years (with nested modules/subjects/lecture refs)
        for (const year of appData.years) {
            await Year.create({
                id: year.id,
                name: year.name,
                icon: year.icon,
                modules: year.modules || []
            });
        }

        console.log('Seeding completed');
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seed();



# MCQ Medical App

Professional quiz application with MongoDB backend and admin panel.

## Setup

1. **Install MongoDB** and start it locally (`mongodb://localhost:27017`)
2. **Create `.env` file** in project root:
   ```
   MONGODB_URI=mongodb://localhost:27017/mcq_app
   PORT=3000
   ```
3. **Install dependencies and seed database**:
   ```bash
   npm install
   npm run seed
   ```
   Note: The seed script creates the year/module/subject hierarchy structure. Lecture content is managed through the admin panel.
4. **Start the application**:
   ```bash
   run_app.bat
   ```
   Or manually: `npm start` then open `http://localhost:3000`

## API Endpoints

- `GET /api/years` → hierarchical list of years/modules/subjects/lecture refs
- `GET /api/lectures/:lectureId` → lecture with questions

## Admin Panel

- Open `http://localhost:3000/admin.html`
- Create lectures: choose Year/Module/Subject, enter lecture ID/name, add questions, Save Lecture
- Full CRUD operations available via REST API

## Database

- **MongoDB Collections**: `years`, `lectures`
- **View/Edit**: Use MongoDB Compass or mongosh
- **Reseed**: `npm run seed`

## Project Structure

```
├── server/
│   ├── index.js          # Express server & API routes
│   ├── models/           # MongoDB schemas
│   └── seed/             # Seed data & scripts
├── js/                   # Frontend JavaScript
├── css/                  # Stylesheets
└── admin.html           # Admin panel
```



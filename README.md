 # Job Application Tracker

A small MERN application that keeps job applications and their status in one place, so that a job seeker does not lose track of where they applied.

## Features
- Add an application (company and role)
- View all applications, newest first
- Change status: Applied, Interview, Offer, Rejected
- Filter by status
- Delete with a confirmation prompt
- Input validation and error messages
- Buttons are disabled while a request is running

## Technologies
MongoDB Atlas, Mongoose, Express.js, Node.js, React (Vite)

## Architecture
React screen -> REST API (Express) -> Mongoose model -> MongoDB Atlas

```
backend/
  server.js             server setup and database connection
  models/Job.js         data shape and validation
  routes/jobRoutes.js   API routes and error handling
frontend/
  src/App.jsx           user interface
```

| Method | Path | Purpose |
|---|---|---|
| GET | /api/jobs | List applications |
| POST | /api/jobs | Add an application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

## Setup
Requires Node.js and a MongoDB Atlas connection string.

```
cd backend
npm install
```

Create `backend/.env`:

```
PORT=5000
MONGO_URI=your_connection_string
```

```
cd ../frontend
npm install
```

## Run
Terminal 1:

```
cd backend
node server.js
```

Terminal 2:

```
cd frontend
npm run dev
```

Open http://localhost:5173

## Screenshots
![Application](screenshots/app.png)
![Validation](screenshots/validation.png)
![Code0 review](screenshots/code0.png)

## Testing (manual)
- Added, updated, filtered and deleted records
- Submitting empty fields shows an error
- An invalid status ("Hired") is rejected by the API
- Delete: Cancel keeps the record, OK removes it

## Debugging notes
- `ReferenceError: js is not defined`: removed a stray word on line 1 of server.js
- `mongodb+srv URI cannot have port number`: corrected the connection string in .env
- `querySrv EREFUSED`: set public DNS servers in server.js

## AI development experience

### Code0 activity 1: API review
- Asked: review jobRoutes.js for errors and missing validation
- Changed: only allowed fields are saved, empty updates are rejected, server errors return 500 without internal details
- Not changed: login is out of scope for this small app
- Verified: an invalid status returns "Invalid input"

### Code0 activity 2: Frontend review
- Asked: review App.jsx for bugs and usability problems
- Changed: added delete confirmation and disabled controls while saving
- Verified: tested both Cancel and OK on delete

### Code0 activity 3: Understanding the data flow
- Asked: trace what happens from clicking Add until the record is saved
- Verified: checked the steps against App.jsx, jobRoutes.js and Job.js
- Correction: Code0 said run() clears the form fields, but the action inside addJob() does
- Outcome: I understand how the frontend, API and database connect

### Other AI help
I also used Claude for step-by-step guidance and starter code.

## Known limitations
- No login; anyone with access to the API can change data
- Form fields have no labels for screen readers
- API address is fixed in the code
- No success messages
- No automated tests
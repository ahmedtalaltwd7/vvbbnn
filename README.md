# SvelteKit Form App

A simple web application built with SvelteKit that includes user authentication and form submission to SQLite database.

## Features

- **Login System**: Simple authentication with hardcoded credentials
- **Form Submission**: 8-field form that saves data to SQLite database
- **Session Management**: Client-side session storage
- **Modern UI**: Clean, responsive design

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## Usage

### Login
- **Username:** `user`
- **Password:** `pass`

### Form Submission
After logging in, you'll be redirected to a form with 8 text fields. Fill in all fields and click Submit to save the data to the SQLite database.

## Project Structure

```
src/
├── lib/
│   ├── auth.js          # Authentication utilities
│   └── database.js      # SQLite database operations
├── routes/
│   ├── api/
│   │   ├── login/       # Login API endpoint
│   │   └── submit-form/ # Form submission API endpoint
│   ├── form/            # Form page
│   ├── +layout.svelte   # Main layout
│   └── +page.svelte     # Login page
├── app.css              # Global styles
└── app.html             # HTML template
```

## Database

The app automatically creates a SQLite database (`database.db`) with the following schema:

```sql
CREATE TABLE form_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  field1 TEXT,
  field2 TEXT,
  field3 TEXT,
  field4 TEXT,
  field5 TEXT,
  field6 TEXT,
  field7 TEXT,
  field8 TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Build for Production

```bash
npm run build
```

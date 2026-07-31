# URL Shortener Project

This workspace contains two Node.js URL shortener applications:

- [URL shortner_statefull](URL%20shortner_statefull)
- [URL shortner_stateless](URL%20shortner_stateless)

Both projects let users shorten long URLs, redirect through a short link, and manage their URLs with authentication.

## Features

- Create short URLs from long links
- Redirect short links to the original destination
- User signup and login
- Protected routes for authenticated users
- Visit tracking for shortened links
- Server-rendered pages using EJS

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- EJS for views
- Cookie-based auth in the stateful version
- JWT-based auth in the stateless version

## Project Structure

- `controllers/` contains request handlers
- `models/` contains MongoDB schemas
- `routes/` defines API and page routes
- `views/` holds the EJS templates
- `middlewares/` contains authentication logic

## Setup

1. Open either project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project folder.
4. Add your environment variables:
   ```env
   PORT=8001
   MONGOURL=YOURMONGOURL
   ```

## Run the App

Start the server with:

```bash
npm start
```

Then open your browser at:

```text
http://localhost:8001
```

## Notes

- Make sure MongoDB is running before starting the app.
- The stateful version uses cookies for session handling.
- The stateless version uses JWT tokens for authentication.

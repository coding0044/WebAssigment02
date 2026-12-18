# CampusFlow Student Management

Student CRUD application using Express, EJS, Mongoose, and MongoDB Atlas.

## Setup

1. Install Node.js 20.19 or newer.
2. Install dependencies with `npm install`.
3. Edit `.env` and set `MONGODB_URI` to your own MongoDB Atlas connection string, with `studentDB` as its database name. Replace the username and password placeholders; URL-encode special characters in credentials.
4. Set `SESSION_SECRET` to a long, unique random value. Never commit `.env`.
5. In Atlas, allow your development machine's IP address and create a database user with suitable privileges.
6. Run `npm run dev` for development or `npm start` for production mode. Open http://localhost:3000.

`.env.example` contains placeholders only. Keep `.env` local; it is ignored by Git.

## Deploy to Vercel

1. Import the GitHub repository into Vercel. The included `vercel.json` routes requests to the Express serverless function.
2. In the Vercel project settings, add `MONGODB_URI`, `SESSION_SECRET`, and `NODE_ENV` (`production`) under **Settings → Environment Variables**. Use an Atlas URI whose database name is `studentDB`; never put real credentials in `vercel.json` or `.env.example`.
3. In MongoDB Atlas, allow network access from Vercel (for a quick test Atlas supports `0.0.0.0/0`; use a database user with a strong rotated password and least-privilege access).
4. Redeploy after setting environment variables. Check Vercel's **Runtime Logs** if the app displays “Database unavailable”; confirm the URI is valid, credentials are URL-encoded as needed, and the Atlas network rule permits the connection.

The Express app exports the application for Vercel and only opens a local listener when run directly with `npm start`/`npm run dev`.

## Features

Create, list, filter by major, view, edit, and delete students. Mongoose validates required fields, supported majors, integer age, and age range 16–60. User-facing views escape interpolated values, and database failures are logged on the server without showing stack traces or credentials in the UI.

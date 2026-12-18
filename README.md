# CampusFlow Student Management

Student CRUD application using Express, EJS, Mongoose, and MongoDB Atlas.

## Setup

1. Install Node.js 20.19 or newer.
2. Install dependencies with `npm install`.
3. Edit `.env` and set `MONGODB_URI` to your own MongoDB Atlas connection string, with `studentDB` as its database name. Replace the username and password placeholders; URL-encode special characters in credentials.
4. Set `SESSION_SECRET` to a long, unique random value. Never commit `.env`.
5. In Atlas, allow your development machine's IP address and create a database user with suitable privileges.
6. Run `npm run dev` for development or `npm start` for production mode. Open http://localhost:3000.

`.env.example` contains placeholders only. The checked-in `.env` is a local template and does not contain valid credentials until configured.

## Features

Create, list, filter by major, view, edit, and delete students. Mongoose validates required fields, supported majors, integer age, and age range 16–60. User-facing views escape interpolated values, and database failures are logged on the server without showing stack traces or credentials in the UI.

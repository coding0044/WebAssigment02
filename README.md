# 🎓 CampusFlow – Student Management System

A modern Student Management System built using **Node.js, Express.js, EJS, Mongoose, and MongoDB Atlas**. CampusFlow provides an easy-to-use interface to manage student records with complete CRUD functionality.

## 🚀 Features

- **Add Students:** Register new students with their personal and academic information.
- **View Students:** Display all registered students.
- **Edit Students:** Update existing student records.
- **Delete Students:** Remove student records.
- **Filter by Major:** Filter students according to their academic major.
- **Data Validation:** Validate required fields, supported majors, and age restrictions.
- **MongoDB Integration:** Store student records securely using MongoDB Atlas.
- **Session Management:** Secure session configuration.
- **Responsive Interface:** Simple and user-friendly EJS interface.
- **Error Handling:** Handle database errors without exposing sensitive information.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| EJS | Server-Side Templating |
| MongoDB Atlas | Cloud Database |
| Mongoose | MongoDB ODM |
| express-session | Session Management |
| dotenv | Environment Variables |
| CSS3 | Styling |

## 📁 Project Structure

```text
CampusFlow/
├── api/
│   └── index.js
├── config/
│   └── db.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── views/
│   ├── layouts/
│   ├── students/
│   └── index.ejs
├── public/
│   ├── css/
│   └── js/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

*Note: The structure above represents the intended organization. Adjust it to match your actual repository.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the Project

```bash
cd CampusFlow
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
SESSION_SECRET=your_unique_random_secret
NODE_ENV=development
```

Replace the placeholder values with your actual credentials.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Configure MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy your MongoDB connection string.
6. Use `studentDB` as your database name.

### 6. Run the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

## ☁️ Deployment on Vercel

CampusFlow can be deployed on Vercel using its Express serverless function configuration.

### Step 1: Push Your Project to GitHub

```bash
git add .
git commit -m "Prepare CampusFlow for deployment"
git push origin main
```

### Step 2: Import Repository into Vercel

1. Visit https://vercel.com
2. Sign in with GitHub.
3. Select **Add New → Project**.
4. Import your CampusFlow repository.
5. Configure the project and deploy.

### Step 3: Add Environment Variables

Go to:

**Vercel Dashboard → Project → Settings → Environment Variables**

Add:

| Variable | Value |
|---|---|
| MONGODB_URI | Your MongoDB Atlas URI |
| SESSION_SECRET | Your unique secret |
| NODE_ENV | production |

### Step 4: Configure MongoDB Atlas

Allow the deployed application to connect to your database through Atlas Network Access. For testing, Atlas supports `0.0.0.0/0`, but restrict network access where possible.

### Step 5: Redeploy

After configuring environment variables, redeploy your application.

Check Vercel Runtime Logs if the application encounters database or server errors.

## 🔐 Security

- Environment variables are used for sensitive configuration.
- `.env` is excluded from Git.
- Session secrets should be unique and strong.
- MongoDB credentials should never be exposed publicly.
- Server errors should not reveal database credentials or stack traces.

## 📋 Validation Rules

- Student name and required fields must be provided.
- Only supported majors are accepted.
- Student age must be an integer.
- Accepted student age range: **16–60 years**.

## 🎯 Project Objectives

CampusFlow aims to simplify student record management through a lightweight web application. It demonstrates full-stack web development concepts, database integration, CRUD operations, server-side rendering, validation, and cloud deployment.

## 👨‍💻 Author

**Faraz Ahmed**

- GitHub: https://github.com/coding0044

## 📄 License

This project is developed for educational and learning purposes. You may modify and extend it according to your requirements.

---

**CampusFlow – Simplifying Student Management.**

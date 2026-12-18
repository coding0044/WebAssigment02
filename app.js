require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');
const Student = require('./models/Student');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const port = Number(process.env.PORT) || 3000;
const sessionSecret = process.env.SESSION_SECRET;
const isProduction = process.env.NODE_ENV === 'production';
const mongoUri = process.env.MONGODB_URI;
const hasPlaceholderUri = !mongoUri || /USERNAME|PASSWORD|cluster0\.example/i.test(mongoUri);
let databaseConnection;

app.set('trust proxy', 1);
mongoose.set('strictQuery', true);

if (hasPlaceholderUri) {
  console.error('MongoDB is not configured. Set MONGODB_URI in the local .env file or deployment environment.');
} else {
  mongoose.connection.on('error', (error) => console.error('MongoDB connection error:', error.message));
  mongoose.connection.on('disconnected', () => console.warn('MongoDB connection disconnected.'));
}

async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (hasPlaceholderUri) throw new Error('MONGODB_URI is missing or still contains placeholder values.');

  if (!databaseConnection) {
    databaseConnection = mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 })
      .then(() => {
        console.log('MongoDB Atlas Connected');
        return mongoose.connection;
      })
      .catch((error) => {
        databaseConnection = undefined;
        console.error('MongoDB Connection Error:', error.message);
        throw error;
      });
  }
  return databaseConnection;
}

if (!sessionSecret || sessionSecret.startsWith('replace-')) {
  console.warn('SESSION_SECRET is using a placeholder. Set a secure value in .env before deployment.');
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(express.json({ limit: '10kb' }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: sessionSecret || 'local-development-only-change-this-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 1000 * 60 * 60 * 8
  }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.successMessages = req.flash('success');
  res.locals.errorMessages = req.flash('error');
  res.locals.dbConnected = mongoose.connection.readyState === 1;
  next();
});

app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    return next();
  } catch (error) {
    return res.status(503).render('error', {
      title: hasPlaceholderUri ? 'Database not configured' : 'Database unavailable',
      message: hasPlaceholderUri
        ? 'Set MONGODB_URI in the deployment environment to connect the student database.'
        : 'The student database could not be reached. Check the deployment environment and MongoDB Atlas network access settings.'
    });
  }
});

app.get('/', async (req, res) => {
  let totalStudents = 0;
  let majorCounts = {};
  if (mongoose.connection.readyState === 1) {
    try {
      [totalStudents, majorCounts] = await Promise.all([
        Student.countDocuments(),
        Student.aggregate([{ $group: { _id: '$major', count: { $sum: 1 } } }])
      ]);
      majorCounts = Object.fromEntries(majorCounts.map(({ _id, count }) => [_id, count]));
    } catch (error) {
      console.error('Dashboard query failed:', error.message);
      req.flash('error', 'Student data is temporarily unavailable. Please try again.');
    }
  }
  res.render('home', { title: 'Dashboard', totalStudents, majorCounts });
});

app.use(studentRoutes);
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page not found', message: 'The page you requested does not exist.' });
});
app.use((error, req, res, next) => {
  console.error('Request error:', error.message);
  if (res.headersSent) return next(error);
  const message = mongoose.connection.readyState === 1
    ? 'Something went wrong while processing your request. Please try again.'
    : 'The database is currently unavailable. Check your Atlas connection settings and try again.';
  res.status(500).render('error', { title: 'Something went wrong', message });
});

if (require.main === module) {
  app.listen(port, () => console.log(`Student Management System listening on http://localhost:${port}`));
}

module.exports = app;

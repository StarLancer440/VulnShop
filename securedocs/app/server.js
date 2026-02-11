const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Weak JWT secret (intentional vulnerability)
const JWT_SECRET = 'weak_secret_123';

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.text({ type: 'application/xml' }));
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB connection (NoSQL Injection vulnerability)
const mongoUri = process.env.MONGO_URI || 'mongodb://securedocs-db:27017/securedocs';

// Retry connection logic
const connectWithRetry = () => {
    mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
    }).then(() => {
        console.log('Connected to MongoDB');
    }).catch(err => {
        console.error('MongoDB connection error:', err);
        console.log('Retrying MongoDB connection in 5 seconds...');
        setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();

// User schema
const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: String,
    email: String
});

const User = mongoose.model('User', userSchema);

// Document schema
const documentSchema = new mongoose.Schema({
    title: String,
    content: String,
    owner: String,
    isPublic: Boolean,
    createdAt: { type: Date, default: Date.now }
});

const Document = mongoose.model('Document', documentSchema);

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        req.user = null;
        return next();
    }

    try {
        // Weak JWT verification (vulnerable to algorithm confusion)
        const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256', 'none'] });
        req.user = decoded;
        next();
    } catch (err) {
        req.user = null;
        next();
    }
};

app.use(authenticateToken);

// Import routes
const authRoutes = require('./routes/auth')(User, jwt, JWT_SECRET);
const documentRoutes = require('./routes/documents')(Document, User);
const adminRoutes = require('./routes/admin')(User);
const apiRoutes = require('./routes/api');

app.use('/', authRoutes);
app.use('/', documentRoutes);
app.use('/', adminRoutes);
app.use('/api', apiRoutes);

// Home page
app.get('/', (req, res) => {
    res.render('index', { user: req.user });
});

// Health check endpoint
app.get('/health', (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    res.json({
        status: 'ok',
        database: dbStatus,
        uptime: process.uptime()
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`SecureDocs CTF Challenge running on port ${PORT}`);
});

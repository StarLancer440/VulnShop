const express = require('express');
const router = express.Router();

module.exports = (User, jwt, JWT_SECRET) => {
    // Login page
    router.get('/login', (req, res) => {
        res.render('login', { error: null, user: req.user });
    });

    // Login handler - NoSQL Injection vulnerability
    router.post('/login', async (req, res) => {
        try {
            const { username, password } = req.body;

            // NoSQL Injection vulnerability - direct object usage in query
            // Payload: {"username": {"$ne": null}, "password": {"$ne": null}}
            const user = await User.findOne({ username: username, password: password });

            if (user) {
                const token = jwt.sign(
                    { id: user._id, username: user.username, role: user.role },
                    JWT_SECRET,
                    { algorithm: 'HS256' }
                );

                res.cookie('token', token, { httpOnly: false }); // httpOnly: false for JWT manipulation
                res.redirect('/dashboard');
            } else {
                res.render('login', { error: 'Invalid credentials', user: null });
            }
        } catch (err) {
            res.render('login', { error: 'Login error: ' + err.message, user: null });
        }
    });

    // Register page
    router.get('/register', (req, res) => {
        res.render('register', { error: null, user: req.user });
    });

    // Register handler
    router.post('/register', async (req, res) => {
        try {
            const { username, password, email } = req.body;

            const existingUser = await User.findOne({ username });
            if (existingUser) {
                return res.render('register', { error: 'Username already exists', user: null });
            }

            const newUser = new User({
                username,
                password, // Plaintext password (vulnerability)
                email,
                role: 'user'
            });

            await newUser.save();
            res.redirect('/login');
        } catch (err) {
            res.render('register', { error: 'Registration error: ' + err.message, user: null });
        }
    });

    // Logout
    router.get('/logout', (req, res) => {
        res.clearCookie('token');
        res.redirect('/');
    });

    return router;
};

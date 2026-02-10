const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

module.exports = (User) => {
    // Admin panel - displays local.txt flag
    router.get('/admin', async (req, res) => {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).render('error', {
                user: req.user,
                message: 'Access Denied - Admin privileges required'
            });
        }

        try {
            // Read local.txt flag
            const localFlag = fs.readFileSync('/app/local.txt', 'utf8');

            const users = await User.find({}, 'username email role');
            res.render('admin', { user: req.user, users, localFlag });
        } catch (err) {
            res.status(500).send('Error loading admin panel: ' + err.message);
        }
    });

    // Delete user (CSRF vulnerability - no token)
    router.get('/admin/delete/:id', async (req, res) => {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).send('Access denied');
        }

        try {
            await User.findByIdAndDelete(req.params.id);
            res.redirect('/admin');
        } catch (err) {
            res.status(500).send('Error deleting user');
        }
    });

    return router;
};

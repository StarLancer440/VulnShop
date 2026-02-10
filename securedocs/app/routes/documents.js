const express = require('express');
const router = express.Router();
const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

module.exports = (Document, User) => {
    // Dashboard
    router.get('/dashboard', async (req, res) => {
        if (!req.user) {
            return res.redirect('/login');
        }

        try {
            const documents = await Document.find({ owner: req.user.username });
            res.render('dashboard', { user: req.user, documents });
        } catch (err) {
            res.status(500).send('Error loading dashboard');
        }
    });

    // View document with SSTI vulnerability
    router.get('/document/:id', async (req, res) => {
        if (!req.user) {
            return res.redirect('/login');
        }

        try {
            const doc = await Document.findById(req.params.id);

            if (!doc) {
                return res.status(404).send('Document not found');
            }

            // Check access
            if (doc.owner !== req.user.username && !doc.isPublic && req.user.role !== 'admin') {
                return res.status(403).send('Access denied');
            }

            // Server-Side Template Injection vulnerability
            // The template parameter allows arbitrary EJS code execution
            const template = req.query.template || 'document';
            const templatePath = path.join(__dirname, '../views', template + '.ejs');

            // Vulnerable: allows path traversal and SSTI
            if (fs.existsSync(templatePath)) {
                const rendered = ejs.renderFile(templatePath, { doc, user: req.user }, (err, str) => {
                    if (err) {
                        return res.status(500).send('Template error: ' + err.message);
                    }
                    res.send(str);
                });
            } else {
                // Fallback: render inline template with SSTI vulnerability
                // Payload: ?template=<%= global.process.mainModule.require('child_process').execSync('whoami').toString() %>
                try {
                    const rendered = ejs.render(template, { doc, user: req.user });
                    res.send(rendered);
                } catch (err) {
                    res.status(500).send('Rendering error: ' + err.message);
                }
            }
        } catch (err) {
            res.status(500).send('Error: ' + err.message);
        }
    });

    // Create document
    router.get('/create', (req, res) => {
        if (!req.user) {
            return res.redirect('/login');
        }
        res.render('create', { user: req.user });
    });

    router.post('/create', async (req, res) => {
        if (!req.user) {
            return res.redirect('/login');
        }

        try {
            const { title, content, isPublic } = req.body;

            const doc = new Document({
                title,
                content,
                owner: req.user.username,
                isPublic: isPublic === 'on'
            });

            await doc.save();
            res.redirect('/dashboard');
        } catch (err) {
            res.status(500).send('Error creating document');
        }
    });

    // Download document with directory traversal vulnerability
    router.get('/download', (req, res) => {
        if (!req.user) {
            return res.redirect('/login');
        }

        // Directory Traversal vulnerability - no sanitization
        const filename = req.query.file;

        if (!filename) {
            return res.status(400).send('No file specified');
        }

        // Vulnerable: allows reading arbitrary files
        // Payload: ?file=../../../../../etc/passwd
        const filePath = path.join(__dirname, '../../', filename);

        try {
            if (fs.existsSync(filePath)) {
                res.download(filePath);
            } else {
                res.status(404).send('File not found');
            }
        } catch (err) {
            res.status(500).send('Error downloading file: ' + err.message);
        }
    });

    return router;
};

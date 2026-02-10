const express = require('express');
const router = express.Router();
const axios = require('axios');
const xml2js = require('xml2js');
const { exec } = require('child_process');

// SSRF vulnerability - fetch remote URL
router.get('/fetch', async (req, res) => {
    const url = req.query.url;

    if (!url) {
        return res.status(400).json({ error: 'No URL provided' });
    }

    try {
        // SSRF vulnerability - no URL validation
        // Payload: ?url=http://localhost:3000/admin
        // Payload: ?url=file:///etc/passwd
        const response = await axios.get(url, { timeout: 5000 });
        res.json({
            status: 'success',
            data: response.data,
            headers: response.headers
        });
    } catch (err) {
        res.status(500).json({
            error: 'Fetch error',
            message: err.message
        });
    }
});

// XXE vulnerability - parse XML
router.post('/parse-xml', async (req, res) => {
    try {
        const xmlData = req.body;

        if (!xmlData) {
            return res.status(400).json({ error: 'No XML data provided' });
        }

        // XXE vulnerability - XML external entity processing enabled
        const parser = new xml2js.Parser({
            explicitArray: false,
            // Vulnerable: allows external entities
            xmlns: true,
            explicitRoot: false
        });

        // Vulnerable XXE payload:
        // <?xml version="1.0"?>
        // <!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>
        // <data>&xxe;</data>

        parser.parseString(xmlData, (err, result) => {
            if (err) {
                return res.status(400).json({ error: 'XML parsing error', message: err.message });
            }

            res.json({
                status: 'success',
                parsed: result
            });
        });
    } catch (err) {
        res.status(500).json({ error: 'Error processing XML', message: err.message });
    }
});

// System diagnostics endpoint (requires admin access)
router.get('/diagnostics', (req, res) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }

    const cmd = req.query.cmd;

    if (!cmd) {
        return res.json({
            info: 'System diagnostics endpoint',
            usage: '/api/diagnostics?cmd=<command>'
        });
    }

    // Command injection vulnerability for proof.txt flag
    // Payload: ?cmd=id; sudo cat /app/proof.txt
    exec(cmd, (error, stdout, stderr) => {
        res.json({
            command: cmd,
            output: stdout,
            error: stderr || error?.message
        });
    });
});

module.exports = router;

<?php
session_start();
?>
<!DOCTYPE html>
<html>
<head>
    <title>VulnShop - Training Platform</title>
    <style>
        body { font-family: Arial; max-width: 1200px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
        .header { background: #333; color: white; padding: 20px; margin-bottom: 20px; }
        .nav { background: #444; padding: 10px; margin-bottom: 20px; }
        .nav a { color: white; margin-right: 20px; text-decoration: none; }
        .content { background: white; padding: 20px; border-radius: 5px; }
        .login-form { max-width: 400px; margin: 0 auto; }
        input, textarea { width: 100%; padding: 8px; margin: 5px 0; }
        button { background: #333; color: white; padding: 10px 20px; border: none; cursor: pointer; }
        .footer { margin-top: 20px; padding: 10px; text-align: center; font-size: 12px; color: #666; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🛒 VulnShop - CTF Challenge</h1>
        <p>OSWA Exam Preparation | Capture The Flag Training Environment</p>
    </div>

    <div class="nav">
        <a href="index.php">Home</a>
        <a href="login.php">Login</a>
        <a href="search.php">Search</a>
        <a href="profile.php">Profile</a>
        <a href="upload.php">Upload</a>
        <a href="admin.php">Admin</a>
    </div>

    <div class="content">
        <h2>🎯 Welcome to VulnShop CTF Challenge</h2>
        <p>This is a Capture The Flag (CTF) training environment designed for OSWA exam preparation.</p>
        <p><strong>⚠️ WARNING:</strong> This application is intentionally vulnerable. Never deploy this on a public network!</p>

        <div style="background: #fff3cd; padding: 20px; margin: 20px 0; border-radius: 5px; border-left: 4px solid #ffc107;">
            <h3>🏁 Challenge Objectives:</h3>
            <ol>
                <li><strong>First Flag (local.txt):</strong> Gain administrative access to the application</li>
                <li><strong>Second Flag (proof.txt):</strong> Achieve remote code execution and escalate privileges</li>
            </ol>
            <p><em>Hint: Start by exploring the application's authentication mechanism...</em></p>
        </div>

        <h3>Available Features:</h3>
        <ul>
            <li>User Authentication</li>
            <li>Product Search</li>
            <li>User Profiles</li>
            <li>File Upload</li>
            <li>Admin Panel</li>
        </ul>

        <h3>Getting Started:</h3>
        <p>Explore the application and identify vulnerabilities. Try the <a href="login.php">login page</a> to begin!</p>

        <div style="background: #e9ecef; padding: 15px; margin-top: 20px; border-radius: 5px;">
            <h4>Vulnerability Categories Covered:</h4>
            <ul style="columns: 2;">
                <li>SQL Injection</li>
                <li>Cross-Site Scripting (XSS)</li>
                <li>Command Injection</li>
                <li>Insecure Direct Object Reference (IDOR)</li>
                <li>Unrestricted File Upload</li>
                <li>Broken Access Control</li>
            </ul>
        </div>
    </div>

    <div class="footer">
        <!-- Debug info: <?php echo $_SERVER['REMOTE_ADDR']; ?> -->
        VulnShop v1.0 | For educational purposes only
    </div>
</body>
</html>

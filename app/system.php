<?php
session_start();

// Hidden admin system diagnostics page
// Command injection vulnerability

$is_admin = isset($_SESSION['role']) && $_SESSION['role'] == 'admin';

$output = '';
$command = '';

if ($is_admin && isset($_GET['ping'])) {
    // Command injection vulnerability - no sanitization
    $host = $_GET['ping'];
    $command = "ping -c 3 " . $host;
    $output = shell_exec($command . " 2>&1");
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>System Diagnostics - VulnShop</title>
    <style>
        body { font-family: Arial; max-width: 1200px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
        .header { background: #333; color: white; padding: 20px; margin-bottom: 20px; }
        .nav { background: #444; padding: 10px; margin-bottom: 20px; }
        .nav a { color: white; margin-right: 20px; text-decoration: none; }
        .content { background: white; padding: 20px; border-radius: 5px; }
        input { padding: 10px; width: 60%; margin-right: 10px; }
        button { background: #333; color: white; padding: 10px 20px; border: none; cursor: pointer; }
        .output { background: #1e1e1e; color: #00ff00; padding: 15px; font-family: monospace; margin-top: 20px; border-radius: 5px; white-space: pre-wrap; }
        .warning { background: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin-bottom: 20px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🛒 VulnShop - System Diagnostics</h1>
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
        <?php if (!$is_admin): ?>
            <div class="warning">
                ⚠️ Access Denied. Admin privileges required.
            </div>
            <p>This is a restricted system diagnostics page.</p>
        <?php else: ?>
            <h2>Network Diagnostics</h2>
            <p>Test connectivity to a host using ping:</p>

            <form method="GET">
                <input type="text" name="ping" placeholder="Enter IP address or hostname (e.g., 127.0.0.1)" value="<?php echo htmlspecialchars($_GET['ping'] ?? ''); ?>">
                <button type="submit">Ping Host</button>
            </form>

            <?php if ($output): ?>
                <h3>Command Output:</h3>
                <div class="output"><?php echo htmlspecialchars($output); ?></div>
            <?php endif; ?>

            <div style="margin-top: 30px; padding: 15px; background: #e9ecef; border-radius: 5px;">
                <h3>Quick Tests:</h3>
                <ul>
                    <li><a href="?ping=127.0.0.1">Test localhost</a></li>
                    <li><a href="?ping=8.8.8.8">Test Google DNS</a></li>
                </ul>
            </div>
        <?php endif; ?>
    </div>
</body>
</html>

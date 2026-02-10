#!/bin/bash
set -e

# Wait for files to be mounted
sleep 2

# Install sudo if not present (for privilege escalation challenge)
apt-get update > /dev/null 2>&1 && apt-get install -y sudo > /dev/null 2>&1 || true

# Configure sudo for www-data to read proof.txt (intentional misconfiguration for CTF)
# This simulates a common misconfiguration where web server has limited sudo access
echo "www-data ALL=(ALL) NOPASSWD: /bin/cat /var/www/html/proof.txt" >> /etc/sudoers

# Set appropriate permissions for the flags
# local.txt should be readable by web server (easy to get via admin panel)
if [ -f /var/www/html/local.txt ]; then
    chmod 644 /var/www/html/local.txt
    chown www-data:www-data /var/www/html/local.txt
fi

# proof.txt should be readable only by root (requires RCE + sudo privilege escalation)
if [ -f /var/www/html/proof.txt ]; then
    chmod 600 /var/www/html/proof.txt
    chown root:root /var/www/html/proof.txt
fi

# Ensure uploads directory exists and is writable
mkdir -p /var/www/html/uploads
chmod 777 /var/www/html/uploads

# Execute the main container command
exec "$@"

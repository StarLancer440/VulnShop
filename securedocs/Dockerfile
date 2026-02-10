FROM node:18-alpine

# Install necessary packages for CTF challenge
RUN apk add --no-update sudo bash

WORKDIR /app

# Copy package files
COPY package.json ./
RUN npm install

# Copy application files
COPY app ./app

# Create flag files with proper permissions
RUN echo "e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2" > /app/local.txt && \
    echo "f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4" > /app/proof.txt && \
    chmod 644 /app/local.txt && \
    chmod 600 /app/proof.txt && \
    chown root:root /app/proof.txt

# Configure sudo for node user (privilege escalation vector)
RUN echo "node ALL=(ALL) NOPASSWD: /bin/cat /app/proof.txt" >> /etc/sudoers

# Create uploads directory
RUN mkdir -p /app/uploads && chmod 777 /app/uploads

# Run as node user
USER node

EXPOSE 3000

CMD ["node", "app/server.js"]

// MongoDB initialization script for SecureDocs CTF

db = db.getSiblingDB('securedocs');

// Create users collection with sample data
db.users.insertMany([
    {
        username: 'admin',
        password: 'admin123',
        email: 'admin@securedocs.local',
        role: 'admin'
    },
    {
        username: 'john',
        password: 'password123',
        email: 'john@securedocs.local',
        role: 'user'
    },
    {
        username: 'alice',
        password: 'alice2023',
        email: 'alice@securedocs.local',
        role: 'user'
    }
]);

// Create documents collection with sample documents
db.documents.insertMany([
    {
        title: 'Welcome to SecureDocs',
        content: 'This is a sample document. You can create your own documents!',
        owner: 'admin',
        isPublic: true,
        createdAt: new Date()
    },
    {
        title: 'Private Admin Notes',
        content: 'These are confidential admin notes. Only administrators should see this.',
        owner: 'admin',
        isPublic: false,
        createdAt: new Date()
    }
]);

print('SecureDocs database initialized successfully!');

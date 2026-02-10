# OSWA CTF Training Platform

A collection of deliberately vulnerable web applications designed as Capture The Flag (CTF) challenges for OffSec OSWA exam preparation.

## ⚠️ WARNING

**These applications contain intentional security vulnerabilities. NEVER deploy on public networks or production environments!**

This is for **educational purposes only** and should only be run in isolated, controlled environments.

---

## 🎯 Available CTF Challenges

### 1. **VulnShop** - Classic Web Vulnerabilities
- **Port:** 8080
- **URL:** http://localhost:8080
- **Technology:** PHP 8.2 + MySQL 8.0 + Apache
- **Focus:** SQL Injection, XSS, Command Injection, File Upload

**Vulnerabilities:**
- ✅ SQL Injection (Authentication, Data Extraction)
- ✅ Cross-Site Scripting (Reflected & Stored)
- ✅ Command Injection
- ✅ Broken Access Control
- ✅ Insecure Direct Object Reference (IDOR)
- ✅ Unrestricted File Upload

**Flags:**
- Flag 1 (local.txt): `a8f3c9e2b1d7f6a4e5c8b9d2f1a3e7c6`
- Flag 2 (proof.txt): `9f2e8d1c7b4a6f3e9d8c7b6a5f4e3d2c`

[View VulnShop README](README.md)

---

### 2. **SecureDocs** - Advanced Injection Vulnerabilities
- **Port:** 8081
- **URL:** http://localhost:8081
- **Technology:** Node.js 18 + MongoDB 7.0 + Express
- **Focus:** NoSQL Injection, SSTI, XXE, SSRF

**Vulnerabilities:**
- ✅ NoSQL Injection (MongoDB)
- ✅ JWT Token Manipulation (Weak Secret)
- ✅ Server-Side Template Injection (SSTI)
- ✅ XML External Entity (XXE)
- ✅ Server-Side Request Forgery (SSRF)
- ✅ Directory Traversal
- ✅ Command Injection

**Flags:**
- Flag 1 (local.txt): `e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2`
- Flag 2 (proof.txt): `f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4`

[View SecureDocs README](securedocs/README.md)

---

## 🚀 Quick Start

### Prerequisites
- Docker
- Docker Compose

### Start All CTF Challenges

```bash
docker-compose up -d --build
```

### Access the Applications

- **VulnShop:** http://localhost:8080
- **SecureDocs:** http://localhost:8081

### Stop All Applications

```bash
docker-compose down
```

### Cleanup (Remove all data)

```bash
docker-compose down -v
rm -rf app/uploads/* securedocs/uploads/*
```

---

## 📊 Vulnerability Matrix

| Vulnerability Type | VulnShop (8080) | SecureDocs (8081) |
|-------------------|-----------------|-------------------|
| SQL Injection | ✅ | ❌ |
| NoSQL Injection | ❌ | ✅ |
| XSS (Reflected) | ✅ | ❌ |
| XSS (Stored) | ✅ | ❌ |
| Command Injection | ✅ | ✅ |
| SSTI | ❌ | ✅ |
| XXE | ❌ | ✅ |
| SSRF | ❌ | ✅ |
| Directory Traversal | ❌ | ✅ |
| IDOR | ✅ | ❌ |
| File Upload | ✅ | ❌ |
| JWT Manipulation | ❌ | ✅ |
| Broken Access Control | ✅ | ✅ |

---

## 🎓 Learning Path

### Beginner (Start with VulnShop)
1. SQL Injection basics
2. Cross-Site Scripting (XSS)
3. Basic authentication bypass
4. File upload vulnerabilities

### Intermediate
5. Command injection
6. IDOR exploitation
7. Session manipulation
8. Privilege escalation

### Advanced (Progress to SecureDocs)
9. NoSQL injection in MongoDB
10. JWT token forgery
11. Server-Side Template Injection (SSTI)
12. XML External Entity (XXE) attacks
13. Server-Side Request Forgery (SSRF)
14. Chaining multiple vulnerabilities

---

## 🛠️ Recommended Tools

- **Burp Suite Community Edition** - HTTP proxy and web scanner
- **OWASP ZAP** - Web application security scanner
- **SQLMap** - SQL injection tool
- **NoSQLMap** - NoSQL injection tool
- **jwt_tool** - JWT token manipulation
- **curl** - Command-line HTTP client
- **Browser DevTools** - Built-in browser tools

---

## 📚 OSWA Exam Coverage

Both challenges cover all major vulnerability categories from the OffSec OSWA exam:

- ✅ Cross-Site Scripting (XSS)
- ✅ Cross-Site Request Forgery (CSRF)
- ✅ SQL Injection
- ✅ NoSQL Injection
- ✅ Directory Traversal
- ✅ XML External Entity (XXE)
- ✅ Server-Side Template Injection (SSTI)
- ✅ Command Injection
- ✅ Server-Side Request Forgery (SSRF)
- ✅ Insecure Direct Object Referencing (IDOR)
- ✅ Broken Access Control
- ✅ Unrestricted File Upload

---

## 📝 CTF Challenge Format

Each application follows the same CTF structure:

### Flag 1: local.txt
**Objective:** Gain administrative/privileged access
- Demonstrates authentication bypass
- Tests privilege escalation skills
- Accessible after gaining admin access

### Flag 2: proof.txt
**Objective:** Achieve remote code execution (RCE)
- Requires identifying RCE vectors
- Tests sudo/privilege escalation
- Located in root-owned file with restricted permissions

---

## 🔒 Security Considerations

### Never Do This:
- ❌ Deploy on public internet
- ❌ Use on a network with sensitive systems
- ❌ Test on systems you don't own
- ❌ Share publicly accessible instances

### Best Practices:
- ✅ Run in isolated network/VM
- ✅ Use only for authorized training
- ✅ Document findings professionally
- ✅ Learn the remediation methods
- ✅ Destroy environment when done

---

## 🎯 Challenge Progression

**Recommended Order:**
1. Start with **VulnShop** for foundational vulnerabilities
2. Progress to **SecureDocs** for advanced techniques
3. Try to capture all flags in both applications
4. Practice chaining vulnerabilities together
5. Document your findings as a penetration testing report

---

## 📖 Documentation

- [VulnShop README](README.md) - Full documentation for PHP/MySQL challenge
- [VulnShop HINTS](HINTS.md) - Step-by-step hints for VulnShop
- [SecureDocs README](securedocs/README.md) - Full documentation for Node.js/MongoDB challenge
- [CLAUDE.md](CLAUDE.md) - Developer documentation (VulnShop)

---

## 🏆 Success Criteria

You have successfully completed the OSWA CTF Training Platform when you can:
- ✅ Capture all 4 flags (2 per application)
- ✅ Document the exploitation process for each vulnerability
- ✅ Explain how to remediate each vulnerability
- ✅ Chain multiple vulnerabilities for greater impact
- ✅ Write a professional penetration testing report

---

## ⚖️ Legal Disclaimer

The creators of these applications are not responsible for any misuse. These tools are intended solely for authorized security testing and educational purposes. Users must comply with all applicable laws and regulations.

**You are responsible for ensuring you have permission to test any systems.**

---

## 📞 Support

For educational purposes, refer to:
- OWASP documentation: https://owasp.org
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- OffSec OSWA: https://www.offsec.com/courses/web-200/
- Cybersecurity training platforms: HackTheBox, TryHackMe, PentesterLab

Happy (ethical) hacking! 🎯

// jwt.js
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'your_secret_key';  // Gantilah dengan secret key yang lebih aman

function createToken(payload, expiresIn = '1h') {
    return jwt.sign(payload, SECRET_KEY, { expiresIn });
}

function verifyToken(token) {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        return null;
    }
}

module.exports = { createToken, verifyToken };

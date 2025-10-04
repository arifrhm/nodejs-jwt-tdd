// demo.js - Contoh penggunaan fungsi JWT
const { createToken, verifyToken } = require('./jwt');

// Contoh penggunaan
console.log('=== Demo JWT Implementation ===\n');

// 1. Membuat token
const payload = { 
    userId: 123, 
    username: 'john_doe',
    role: 'admin'
};
console.log('Payload:', payload);

const token = createToken(payload, '5m'); // Token berlaku 5 menit
console.log('Token yang dibuat:', token);
console.log('');

// 2. Memverifikasi token yang valid
console.log('=== Verifikasi Token Valid ===');
const verifiedPayload = verifyToken(token);
console.log('Payload terverifikasi:', verifiedPayload);
console.log('');

// 3. Memverifikasi token yang tidak valid
console.log('=== Verifikasi Token Tidak Valid ===');
const invalidToken = 'invalid.token.here';
const invalidResult = verifyToken(invalidToken);
console.log('Hasil verifikasi token tidak valid:', invalidResult);
console.log('');

// 4. Contoh dengan token yang sudah kadaluarsa
console.log('=== Membuat Token dengan Waktu Sangat Singkat ===');
const shortLivedToken = createToken({ test: 'expired' }, '1s');
console.log('Token dibuat dengan waktu 1 detik:', shortLivedToken);

// Tunggu 2 detik untuk memastikan token kadaluarsa
setTimeout(() => {
    console.log('\n=== Verifikasi Token yang Sudah Kadaluarsa ===');
    const expiredResult = verifyToken(shortLivedToken);
    console.log('Hasil verifikasi token kadaluarsa:', expiredResult);
}, 2000);

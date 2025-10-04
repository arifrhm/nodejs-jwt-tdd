# Node.js JWT Implementation with TDD

Implementasi JSON Web Token (JWT) menggunakan Test-Driven Development (TDD) dengan Node.js.

## Fitur

- ✅ Pembuatan token JWT dengan payload kustom
- ✅ Verifikasi token JWT
- ✅ Penanganan token yang sudah kadaluarsa
- ✅ Penanganan token yang tidak valid
- ✅ Testing komprehensif dengan Jest

## Struktur Proyek

```
nodejs-jwt-tdd/
├── jwt.js          # Implementasi fungsi JWT
├── jwt.test.js     # File testing dengan Jest
├── demo.js         # Contoh penggunaan
├── package.json    # Konfigurasi proyek
└── README.md       # Dokumentasi
```

## Instalasi

```bash
npm install
```

## Penggunaan

### Membuat Token

```javascript
const { createToken } = require('./jwt');

const payload = { userId: 123, username: 'john_doe' };
const token = createToken(payload, '1h'); // Token berlaku 1 jam
```

### Memverifikasi Token

```javascript
const { verifyToken } = require('./jwt');

const verified = verifyToken(token);
if (verified) {
    console.log('Token valid:', verified);
} else {
    console.log('Token tidak valid atau sudah kadaluarsa');
}
```

## Testing

Jalankan semua test:

```bash
npm test
```

Test yang tersedia:
- ✅ Membuat token JWT yang valid
- ✅ Memverifikasi token yang valid
- ✅ Mengembalikan null untuk token yang sudah kadaluarsa
- ✅ Mengembalikan null untuk token yang tidak valid

## Demo

Jalankan demo untuk melihat implementasi dalam aksi:

```bash
node demo.js
```

## Keamanan

⚠️ **Penting**: Ganti `SECRET_KEY` di file `jwt.js` dengan secret key yang lebih aman di lingkungan produksi.

## Teknologi yang Digunakan

- Node.js
- jsonwebtoken library
- Jest testing framework
- TDD (Test-Driven Development) methodology

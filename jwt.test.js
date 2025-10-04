// jwt.test.js
const { createToken, verifyToken } = require('./jwt');

describe('JWT Tests', () => {
    test('Should create a valid JWT token', () => {
        const payload = { userId: 1 };
        const token = createToken(payload);
        
        expect(token).toBeDefined();
    });

    test('Should verify a valid JWT token', () => {
        const payload = { userId: 1 };
        const token = createToken(payload);
        
        const verified = verifyToken(token);
        expect(verified.userId).toEqual(payload.userId);
    });

    test('Should return null for an expired token', (done) => {
        const payload = { userId: 1 };
        const token = createToken(payload, '1s'); // Token expired in 1 second

        setTimeout(() => {
            const verified = verifyToken(token);
            expect(verified).toBeNull();
            done();
        }, 2000);
    });

    test('Should return null for an invalid token', () => {
        const verified = verifyToken('invalid.token.here');
        expect(verified).toBeNull();
    });
});

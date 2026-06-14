const test = require('firebase-functions-test')();

describe('auth Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should handle auth correctly', async () => {
        // TODO: implement once auth is available
        expect(true).toBe(true);
    });
});

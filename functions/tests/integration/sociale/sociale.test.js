const test = require('firebase-functions-test')();

describe('sociale Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should handle sociale correctly', async () => {
        // TODO: implement once sociale is available
        expect(true).toBe(true);
    });
});

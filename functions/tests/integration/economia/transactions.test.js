const test = require('firebase-functions-test')();

describe('transactions Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should handle transactions correctly', async () => {
        // TODO: implement once transactions is available
        expect(true).toBe(true);
    });
});

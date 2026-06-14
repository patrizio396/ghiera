const test = require('firebase-functions-test')();

describe('dungeon Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should handle dungeon correctly', async () => {
        // TODO: implement once dungeon is available
        expect(true).toBe(true);
    });
});

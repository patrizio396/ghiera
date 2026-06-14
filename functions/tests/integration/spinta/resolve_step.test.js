const test = require('firebase-functions-test')();

describe('resolve_step Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should resolve a dungeon step correctly', async () => {
        // TODO: implement once resolve_step is available
        expect(true).toBe(true);
    });
});

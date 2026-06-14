const test = require('firebase-functions-test')();

describe('resolve_fall Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should resolve a fall correctly', async () => {
        // TODO: implement once resolve_fall is available
        expect(true).toBe(true);
    });
});

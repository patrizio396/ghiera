const test = require('firebase-functions-test')();

describe('start_run Cloud Function', () => {
    afterAll(() => {
        test.cleanup();
    });

    it('should initialize a run correctly', async () => {
        // TODO: implement once start_run is available
        expect(true).toBe(true);
    });
});

import supertest from 'supertest';
import app from '../index.js';
const request = supertest(app);
describe('GET /api/images', () => {
    it('should return 200 with valid params', async () => {
        const res = await request.get('/api/images?filename=encenadaport&width=200&height=200');
        expect(res.status).toBe(200);
    });
    it('should return 400 with missing params', async () => {
        const res = await request.get('/api/images?filename=encenadaport');
        expect(res.status).toBe(400);
    });
});
//# sourceMappingURL=endpointSpec.js.map
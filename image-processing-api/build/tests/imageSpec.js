import { resizeImage } from '../utils/imageProcessing.js';
describe('Image Processing', () => {
    it('should resize image successfully', async () => {
        const output = await resizeImage('encenadaport', 200, 200);
        expect(output).toContain('encenadaport_200x200.jpg');
    });
    it('should throw error for non-existing image', async () => {
        await expectAsync(resizeImage('invalid', 200, 200)).toBeRejected();
    });
});
//# sourceMappingURL=imageSpec.js.map
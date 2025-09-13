import express from 'express';
import path from 'path';
import { resizeImage } from '../utils/imageProcessing.js';
const router = express.Router();
router.get('/', async (req, res) => {
    const filename = req.query.filename;
    const width = parseInt(req.query.width);
    const height = parseInt(req.query.height);
    if (!filename || !width || !height) {
        return res.status(400).send('Missing required parameters');
    }
    try {
        const outputPath = await resizeImage(filename, width, height);
        res.sendFile(path.resolve(outputPath));
    }
    catch (error) {
        res.status(500).send(error.message);
    }
});
export default router;
//# sourceMappingURL=image.js.map
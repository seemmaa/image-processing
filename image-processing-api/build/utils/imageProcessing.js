import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
const fullPath = path.resolve('./images');
const thumbPath = path.resolve('./thumb');
export async function resizeImage(filename, width, height) {
    const inputPath = path.join(fullPath, `${filename}.jpg`);
    const outputPath = path.join(thumbPath, `${filename}_${width}x${height}.jpg`);
    console.log("Looking for image at:", inputPath);
    if (!fs.existsSync(inputPath)) {
        throw new Error('Image not found');
    }
    if (fs.existsSync(outputPath)) {
        return outputPath;
    }
    await sharp(inputPath).resize(width, height).toFile(outputPath);
    return outputPath;
}
//# sourceMappingURL=imageProcessing.js.map
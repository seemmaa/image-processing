import express from 'express';
import imagesRouter from './routes/image.js';
const app = express();
const PORT = 3000;
app.use('/api/images', imagesRouter);
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
export default app;
//# sourceMappingURL=index.js.map
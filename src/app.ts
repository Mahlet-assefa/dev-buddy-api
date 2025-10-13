import express, {Application, Request, Response} from 'express';

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req:Request, res:Response) => {
    res.status(200).json({
        message: 'server is running',
        timestamp: new Date().toISOString()
    });
});

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
});
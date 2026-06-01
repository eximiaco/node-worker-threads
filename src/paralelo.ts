import express from 'express';
import { Worker } from 'node:worker_threads';

const app = express();
const port = 3000;

function runFibonacciWorker(n: number): Promise<number> {
	return new Promise((resolve, reject) => {
		const worker = new Worker(
			new URL('./fibonacci.worker.ts', import.meta.url),
			{
				workerData: n,
			},
		);

		worker.once('message', (result: number) => resolve(result));

		worker.once('exit', (code) => {
			if (code !== 0) {
				reject(new Error(`Worker finalizado com codigo ${code}`));
			}
		});
	});
}

app.get('/fibonacci/:n', async (req, res) => {
	const n = Number(req.params.n);
	const result = await runFibonacciWorker(n);
	return res.status(200).json({ n, fibonacci: result });
});

app.get('/status', (_req, res) => {
	return res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
	console.log(`Acesse: http://localhost:${port}`);
});

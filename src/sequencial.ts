import express from 'express';

const app = express();
const port = 300;

function fibonacci(n: number): number {
	if (n <= 1) return n;
	return fibonacci(n - 2) + fibonacci(n - 1);
}

app.get('/fibonacci/:n', (req, res) => {
	const n = Number(req.params.n);
	return res.status(200).json({ n, fibonacci: fibonacci(n) });
});

app.get('/status', (_req, res) => {
	return res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
	console.log(`Acesse: http://localhost:${port}`);
});

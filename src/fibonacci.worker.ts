import { parentPort, workerData } from 'node:worker_threads';

const n = Number(workerData);

function fibonacci(n: number): number {
	if (n <= 1) return n;
	return fibonacci(n - 2) + fibonacci(n - 1);
}

parentPort?.postMessage(fibonacci(n));

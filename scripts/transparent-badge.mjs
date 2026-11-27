import sharp from 'sharp';
import { join } from 'path';
import { renameSync } from 'fs';

function isBackground(r, g, b, a) {
	if (a < 10) return true;
	// Fond blanc / quasi blanc autour du badge uniquement
	return r > 235 && g > 235 && b > 235;
}

async function removeOuterBackground(input, output) {
	const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	const { width, height } = info;
	const visited = new Uint8Array(width * height);
	const queue = [];

	const seed = (x, y) => {
		const idx = y * width + x;
		if (visited[idx]) return;
		const i = idx * 4;
		if (!isBackground(data[i], data[i + 1], data[i + 2], data[i + 3])) return;
		visited[idx] = 1;
		queue.push(idx);
	};

	for (let x = 0; x < width; x++) {
		seed(x, 0);
		seed(x, height - 1);
	}
	for (let y = 0; y < height; y++) {
		seed(0, y);
		seed(width - 1, y);
	}

	while (queue.length) {
		const idx = queue.pop();
		const x = idx % width;
		const y = (idx - x) / width;
		const neighbors = [
			[x - 1, y],
			[x + 1, y],
			[x, y - 1],
			[x, y + 1],
		];

		for (const [nx, ny] of neighbors) {
			if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
			const nIdx = ny * width + nx;
			if (visited[nIdx]) continue;
			const i = nIdx * 4;
			if (!isBackground(data[i], data[i + 1], data[i + 2], data[i + 3])) continue;
			visited[nIdx] = 1;
			queue.push(nIdx);
		}
	}

	for (let idx = 0; idx < width * height; idx++) {
		if (visited[idx]) {
			const i = idx * 4;
			data[i + 3] = 0;
		}
	}

	const temp = `${output}.tmp.png`;
	await sharp(data, { raw: { width, height, channels: 4 } })
		.png()
		.toFile(temp);
	renameSync(temp, output);
	console.log(`Badge transparent: ${output} (${width}x${height})`);
}

await removeOuterBackground(
	join('src/assets/hero-badge-source.png'),
	join('src/assets/hero-badge.png'),
);

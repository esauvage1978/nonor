import sharp from 'sharp';
import { join } from 'path';
import { renameSync } from 'fs';

async function makeTransparent(input, output, { removeWhite = true, removeBlack = false } = {}) {
	const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

	for (let i = 0; i < data.length; i += 4) {
		const r = data[i];
		const g = data[i + 1];
		const b = data[i + 2];
		const isWhite = removeWhite && r > 240 && g > 240 && b > 240;
		const isBlack = removeBlack && r < 20 && g < 20 && b < 20;
		if (isWhite || isBlack) {
			data[i + 3] = 0;
		}
	}

	const temp = `${output}.tmp.png`;
	await sharp(data, {
		raw: { width: info.width, height: info.height, channels: 4 },
	})
		.png()
		.toFile(temp);

	renameSync(temp, output);
	console.log(`Created ${output} (${info.width}x${info.height})`);
}

await makeTransparent(join('src/assets/logo.png'), join('src/assets/logo.png'), { removeWhite: true });
await makeTransparent(join('src/assets/hero-badge-source.png'), join('src/assets/hero-badge.png'), {
	removeWhite: true,
	removeBlack: true,
});
await makeTransparent(join('src/assets/separator-botanical.png'), join('src/assets/separator-botanical.png'), {
	removeWhite: true,
});

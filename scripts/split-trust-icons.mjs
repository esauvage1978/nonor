import { mkdirSync } from 'fs';
import { join } from 'path';
import sharp from 'sharp';

const src =
	'C:/Users/emman/.cursor/projects/c-wamp64-www-site-vitrine-nonor/assets/c__Users_emman_AppData_Roaming_Cursor_User_workspaceStorage_0b8a515cd868b9f6f2950f1b893dc935_images_ChatGPT_Image_23_juin_2026__16_53_18-94813730-f33a-4227-a086-6a1e16e9a6f5.png';
const outDir = 'src/assets/trust-icons';

mkdirSync(outDir, { recursive: true });

const meta = await sharp(src).metadata();
const w = meta.width;
const h = meta.height;
const slice = Math.floor(w / 4);
const names = ['experience', 'homemade', 'fresh', 'zone'];

for (let i = 0; i < 4; i++) {
	const left = i * slice;
	const width = i === 3 ? w - left : slice;
	await sharp(src)
		.extract({ left, top: 0, width, height: h })
		.png()
		.toFile(join(outDir, `${names[i]}.png`));
	console.log(`Wrote ${names[i]}.png (${width}x${h})`);
}

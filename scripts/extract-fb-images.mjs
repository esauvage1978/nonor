import fs from 'fs';

const html = fs.readFileSync(process.argv[2] || 'tmp_fb_page.html', 'utf8');

// Unescape JSON-style URLs
const normalized = html.replace(/\\\//g, '/');

const patterns = [
	/https:\/\/scontent[^"'\s\\<>]+/g,
	/https:\/\/external[^"'\s\\<>]+\.(jpg|jpeg|png|webp)[^"'\s\\<>]*/gi,
];

const all = new Set();
for (const pattern of patterns) {
	for (const match of normalized.matchAll(pattern)) {
		let url = match[0];
		// Clean trailing escaped chars
		url = url.replace(/\\u0026/g, '&').replace(/&amp;/g, '&');
		if (!url.includes('emoji') && !url.includes('rsrc.php')) {
			all.add(url);
		}
	}
}

const images = [...all].filter((u) => u.includes('scontent'));

console.log(`Found ${images.length} scontent URLs`);
images.forEach((u) => console.log(u));

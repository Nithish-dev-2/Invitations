import assert from 'node:assert/strict';
import sharp from 'sharp';
const base='https://exquisite-mistyrose-lapwing-87.hostingersite.com';
const agents={mobile:'WhatsApp/2.26.1 A',desktop:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) WhatsApp/2.26.1',crawler:'facebookexternalhit/1.1'};
let imageUrl;
for(const [device,agent] of Object.entries(agents)) for(const query of ['', '?=groom', '?=bride']) {
 const response=await fetch(base+'/'+query,{headers:{'User-Agent':agent}});
 assert.equal(response.status,200,`${device} ${query}: page must be accessible without login`);
 const html=await response.text();
 imageUrl=html.match(/property="og:image" content="([^"]+)"/)?.[1];
 assert.ok(imageUrl?.includes('/thumbnail.jpg?v='),`${device}: missing JPG preview`);
 assert.match(html,/property="og:image:type" content="image\/jpeg"/);
 console.log(`${device} ${query || '/'}: HTTP 200; versioned JPG metadata present`);
}
const image=await fetch(imageUrl,{headers:{'User-Agent':agents.mobile}});
assert.equal(image.status,200);
assert.match(image.headers.get('content-type')||'',/image\/jpeg/);
const bytes=Buffer.from(await image.arrayBuffer());
const metadata=await sharp(bytes).metadata();
assert.equal(metadata.format,'jpeg');assert.equal(metadata.width,1200);assert.equal(metadata.height,1200);
console.log(`Thumbnail: anonymous HTTP 200, image/jpeg, 1200×1200, ${bytes.length} bytes.`);

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])}
test('shared branding is rendered on every public and admin HTML page',()=>{
 const pages=walk('dist').filter(p=>p.endsWith('.html'));
 assert.ok(pages.length>=44);
 for(const page of pages){
  const html=readFileSync(page,'utf8');
  assert.equal((html.match(/class="brand-icon"/g)||[]).length,2,page);
  assert.equal((html.match(/class="brand-wordmark">Konut<b>Seyir<\/b>/g)||[]).length,2,page);
  assert.match(html,/rel="icon"[^>]*href="\/konutseyir-icon\.svg\?v=2"/,page);
 }
});
test('icon formats, dimensions and manifest are consistent',()=>{
 const svg=readFileSync('dist/konutseyir-icon.svg','utf8');
 assert.equal(svg,readFileSync('dist/favicon.svg','utf8'));
 for(const color of ['#101010','#FFFFFF','#2DD4BF'])assert.ok(svg.includes(color));
 for(const [name,size] of [['icon-192.png',192],['icon-512.png',512],['icon-maskable-512.png',512],['apple-touch-icon.png',180]]){
  const png=readFileSync('dist/'+name);assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);
 }
 const manifest=JSON.parse(readFileSync('dist/manifest.webmanifest','utf8'));
 for(const icon of manifest.icons)assert.ok(readFileSync('dist'+icon.src.split('?')[0]).length>0);
 assert.ok(readFileSync('dist/fonts/manrope-800.woff').length>0);
 assert.match(readFileSync('src/brand.css','utf8'),/font-weight:800/);
});

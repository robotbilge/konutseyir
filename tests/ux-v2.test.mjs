import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {distinctHeadlines} from '../lib/news-grouping.mjs';
test('home groups repeated news without removing distinct topics',()=>{
 const items=[{slug:'a',title:'Memur lojmanlarında 2027 kira tarifesi açıklandı'},{slug:'b',title:'2027 lojman kiraları belli oldu: 100 metrekarelik konutun kirası ne kadar olacak?'},{slug:'c',title:'Memur lojmanlarında 2027 kira tarifesi açıklandı: yeni ücretler belli oldu'},{slug:'d',title:'İstanbul konut satışları Kasım ayında geriledi'},{slug:'e',title:'Kredi faizleri düşüş gösterdi'}];
 assert.deepEqual(distinctHeadlines(items).map(x=>x.slug),['a','d','e']);
});
test('UX v2 has a quick form before guidance, a saved comparison, and article and city searches',()=>{
 const home=readFileSync('dist/index.html','utf8'),analysis=readFileSync('dist/ev-analizi/index.html','utf8'),guides=readFileSync('dist/rehber/index.html','utf8'),cities=readFileSync('dist/sehirler/index.html','utf8');
 assert.match(home,/Konut fiyat endeksi · yıllık/);
 assert.ok(analysis.indexOf('id="analysis-price"')<analysis.indexOf('aria-label="Analiz adımları"'));
 assert.match(analysis,/Örnek verilerle dene/);
 assert.match(analysis,/Konut karar dosyam/);
 assert.match(guides,/id="guide-search"/);
 assert.match(cities,/id="city-search"/);
});

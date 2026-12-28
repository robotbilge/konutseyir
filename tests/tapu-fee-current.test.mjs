import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('2026 tapu fee page explains the legal base and current official sources',()=>{
 const html=readFileSync('dist/hesaplama/tapu-harci/index.html','utf8');
 for(const term of ['Harca esas bedel (TL)','Gerçek satış bedeli ile emlak vergisi değerinden yüksek olanı girin','binde 20 (%2)','TKGM · 2026 yılı döner sermaye ücret tarifesi','2026-12-28'])assert.ok(html.includes(term),term);
 assert.ok(html.includes('tkgm.gov.tr/doner-sermaye-isletme-mudurlugu/duyurular/'));
 assert.ok(html.includes('GİB · Gayrimenkul alım-satımında tapu harcı'));
 assert.ok(html.includes('Harçlar Kanunu'));
});
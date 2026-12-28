import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const tools=readFileSync(new URL('../components/tool-editorial.tsx',import.meta.url),'utf8');
const evidence=readFileSync(new URL('../lib/editorial-quality.ts',import.meta.url),'utf8');
const guides=readFileSync(new URL('../app/rehber/[slug]/page.tsx',import.meta.url),'utf8');

test('every calculator page has its own calculation steps and FAQ fallback',()=>{
  const pageBlock=tools.match(/const toolPages:Record[\s\S]*?\n};/)?.[0]??'';
  const slugs=[...pageBlock.matchAll(/(?:['"])?([a-z0-9-]+)(?:['"])?\s*:\{name:/g)].map(match=>match[1]);
  const stepsBlock=evidence.match(/export const toolMethodSteps:[\s\S]*?\n};/)?.[0]??'';
  const faqBlock=evidence.match(/export const toolDefaultFaqs:[\s\S]*?\n};/)?.[0]??'';
  assert.equal(slugs.length,18,'expected all 18 calculator/editorial routes');
  for(const slug of slugs)assert.ok(stepsBlock.includes('"'+slug+'":'),slug+' needs distinct method steps');
  assert.match(tools,/toolDefaultFaqs\[slug\]/,'pages without authored FAQs need tool-specific fallback questions');
  for(const slug of ['emlak-komisyonu','kira-artis-orani','altin-bazli-konut','hisseli-tapu','kredi','mevduat','net-satis','tcmb-ilan','tuik-karsilastir','altinla-konut'])assert.ok(faqBlock.includes('"'+slug+'":'),slug+' needs specific FAQs');
});

test('guide hero imagery is not reused across articles',()=>{
  const visualBlock=guides.match(/const guideVisuals:[\s\S]*?\n};/)?.[0]??'';
  const sources=[...visualBlock.matchAll(/src:'([^']+)'/g)].map(match=>match[1]);
  assert.ok(sources.length>=6,'several topic-specific guide visuals should remain');
  assert.equal(new Set(sources).size,sources.length,'a hero image must not repeat across guide articles');
});

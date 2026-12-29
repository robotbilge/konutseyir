import {mkdir,writeFile} from 'node:fs/promises';
import {saleListings} from '../lib/sale-listings.mjs';
const items=new Map();
for(const mode of ['satis','kiralama']){
 let pages=1;
 for(let page=1;page<=Math.min(pages,100);page++){
  const result=await saleListings(new Request('https://konutseyir.com/api/tasinmaz-satislari?tur='+mode+'&sayfa='+page),fetch,100);
  if(!result.ok)throw Error('İhaleSoft snapshot '+mode+': '+result.status);
  const data=await result.json();pages=data.pages;
  for(const item of data.items)items.set(mode+':'+item.id,item);
 }
}
await mkdir('public/data',{recursive:true});
await writeFile('public/data/tasinmaz-satislari.json',JSON.stringify({items:[...items.values()],retrievedAt:new Date().toISOString(),source:'İhaleSoft'}));
console.log('İhaleSoft snapshot:',items.size,'listings');

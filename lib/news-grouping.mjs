// Conservative headline clustering, only on the homepage. Source articles remain available.
const stop=new Set(['ve','ile','bir','için','bu','da','de','ne','kadar','belli','oldu','açıklandı','yeni','güncel','son','haber','haberi','detaylar']);
function terms(title=''){
 return new Set(String(title).toLocaleLowerCase('tr-TR').normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>1&&!stop.has(t)).map(t=>t.replace(/(larında|lerinde|larının|lerinin|ların|lerin|ları|leri|lar|ler|ında|inde|ında|in|ın)$/u,'')));
}
export function distinctHeadlines(items,limit=3){
 const chosen=[];
 for(const item of Array.isArray(items)?items:[]){
  if(!item?.title||!item.slug)continue;
  const tokens=terms(item.title);
  const near=chosen.some(prev=>{
   if(prev.item.slug===item.slug)return true;
   const shared=[...tokens].filter(t=>prev.tokens.has(t)).length;
   return shared>=3&&shared/Math.min(tokens.size,prev.tokens.size)>=0.60;
  });
  if(!near)chosen.push({item,tokens});
  if(chosen.length>=limit)break;
 }
 return chosen.map(x=>x.item);
}

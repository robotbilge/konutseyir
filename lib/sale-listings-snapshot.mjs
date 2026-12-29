export function snapshotListings(snapshot,params){
 const normalize=s=>String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i');
 const city=normalize(params.get('il')).trim(),query=normalize(params.get('q')).trim();
 const page=Number(params.get('sayfa')||1);
 if(!Number.isSafeInteger(page)||page<1||page>9999||city.length>40||query.length>100)return null;
 if(!Array.isArray(snapshot.items)||!snapshot.retrievedAt)return null;
 const matches=snapshot.items.filter(x=>(!city||normalize(x.city)===city)&&(!query||query.split(/\s+/).every(term=>normalize([x.title,x.agency,x.city,x.district].join(' ')).includes(term))));
 return {items:matches.slice((page-1)*20,page*20),total:matches.length,pages:Math.max(1,Math.ceil(matches.length/20)),page,retrievedAt:snapshot.retrievedAt,source:'İhaleSoft',snapshot:true};
}

import {listingSourceGroup,normalizeListingText,sourceGroups} from './listing-source-groups.mjs';
export function snapshotListings(snapshot,params){
 const city=normalizeListingText(params.get('il')).trim(),query=normalizeListingText(params.get('q')).trim();
 const page=Number(params.get('sayfa')||1),mode=params.get('tur')||'satis',group=params.get('kaynak')||'';
 if(!Number.isSafeInteger(page)||page<1||page>9999||city.length>40||query.length>100||!['satis','kiralama'].includes(mode)||(group&&!sourceGroups.includes(group)))return null;
 if(!Array.isArray(snapshot.items)||!snapshot.retrievedAt)return null;
 const matches=snapshot.items.filter(x=>(x.listingType||'satis')===mode&&(!group||listingSourceGroup(x)===group)&&(!city||normalizeListingText(x.city)===city)&&(!query||query.split(/\s+/).every(term=>normalizeListingText([x.title,x.agency,x.city,x.district].join(' ')).includes(term))));
 const counts=Object.fromEntries(sourceGroups.map(g=>[g,matches.filter(x=>listingSourceGroup(x)===g).length]));
 return {items:matches.slice((page-1)*20,page*20).map(x=>({...x,sourceGroup:listingSourceGroup(x)})),total:matches.length,pages:Math.max(1,Math.ceil(matches.length/20)),page,retrievedAt:snapshot.retrievedAt,source:'İhaleSoft',snapshot:true,counts};
}

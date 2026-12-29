const endpoint='https://www.ihalesoft.com/api/ihaleler';

const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':status===200?'public, max-age=120, s-maxage=300':'no-store','X-Content-Type-Options':'nosniff'}});
const safeText=(v,max=300)=>typeof v==='string'?v.trim().slice(0,max):'';
function safeLink(v,provider=false){
 try{const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password)return null;
 if(provider&&(!['www.ihalesoft.com','ihalesoft.com'].includes(u.hostname)||!u.pathname.startsWith('/ihale/')))return null;
 return u.href;}catch{return null}
}
const date=v=>typeof v==='string'&&Number.isFinite(Date.parse(v))?v:null;
export async function saleListings(request,fetcher=fetch,pageSize=20){
 if(request.method!=='GET')return json({error:'Yalnızca GET destekleniyor.'},405);
 const input=new URL(request.url).searchParams;
 const il=(input.get('il')||'').trim(),q=(input.get('q')||'').trim(),page=input.get('sayfa')||'1';
 if(!/^\d{1,4}$/.test(page)||Number(page)<1||il.length>40||!/^[\p{L}\s]*$/u.test(il)||q.length>100)return json({error:'Geçersiz arama parametresi.'},400);
 const mode=input.get('tur')||'satis';
 if(!['satis','kiralama'].includes(mode))return json({error:'Geçersiz ilan türü.'},400);
 const category=mode==='kiralama'?'gayrimenkul_kira':'gayrimenkul_satis';
 const url=new URL(endpoint);url.search=new URLSearchParams({kategori:category,tur:mode,adet:String(pageSize),sayfa:String(Number(page))});
 if(il)url.searchParams.set('il',il.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i').replace(/\s+/g,'-'));if(q)url.searchParams.set('q',q);
 try{
  const response=await fetcher(url.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(9000),redirect:'error',cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':300,'400-599':0}}});
  if(!response.ok)throw Error('upstream');
  const data=await response.json();
  if(!Array.isArray(data.ihaleler)||!Number.isSafeInteger(data.toplam)||data.toplam<0||!Number.isSafeInteger(data.sayfa_sayisi)||data.sayfa_sayisi<0)throw Error('invalid payload');
  const seen=new Set(),items=[];
  for(const row of data.ihaleler.slice(0,pageSize)){
   if(!row||row.tur!==mode||!Array.isArray(row.kategoriler)||!row.kategoriler.includes(category))continue;
   const id=safeText(row.id,100),title=safeText(row.baslik,400),url=safeLink(row.url,true);
   if(!id||!title||!url||seen.has(id))continue;seen.add(id);
   items.push({id,title,url,listingType:mode,agencyType:safeText(row.kurum_tip,80),agency:safeText(row.kurum),city:safeText(row.il,80),district:safeText(row.ilce,100),publishedAt:date(row.yayin_tarihi),saleDate:date(row.ihale_tarihi),sourceUrl:safeLink(row.kaynak_url)});
  }
  return json({total:data.toplam,pages:data.sayfa_sayisi,page:Number(page),items,source:'İhaleSoft',retrievedAt:new Date().toISOString()});
 }catch{return json({error:'İlan kaynağına şu anda ulaşılamıyor. Lütfen tekrar deneyin.'},502)}
}

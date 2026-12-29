import {saleListings} from '../../lib/sale-listings.mjs';
import {snapshotListings} from '../../lib/sale-listings-snapshot.mjs';
export async function onRequest(context){
 const url=new URL(context.request.url);
 if(url.pathname.replace(/\/$/,'')==='/api/tasinmaz-satislari'){
  if(context.request.method==='GET'&&context.env.ASSETS){
   try{
    const response=await context.env.ASSETS.fetch(new Request(new URL('/data/tasinmaz-satislari.json',url)));
    if(response.ok){
     const result=snapshotListings(await response.json(),url.searchParams);
     if(result)return Response.json(result,{headers:{'Cache-Control':'public, max-age=120, s-maxage=300'}});
     return Response.json({error:'Geçersiz arama parametresi.'},{status:400});
    }
   }catch{}
  }
  if(url.searchParams.get('kaynak'))return Response.json({error:'Kurum filtreli liste şu anda alınamıyor.'},{status:503});
  return saleListings(context.request);
 }
 if(!context.env.MARKET_API)return Response.json({error:'Veri servisi bağlı değil',status:'not_configured'},{status:503});
 try{return await context.env.MARKET_API.fetch(context.request)}catch{return Response.json({error:'Veri servisine erişilemiyor',status:'unavailable'},{status:503})}
}

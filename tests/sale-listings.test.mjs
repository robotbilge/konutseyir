import {test} from 'node:test';
import assert from 'node:assert/strict';
import {saleListings} from '../lib/sale-listings.mjs';
const req=(q='')=>new Request('https://konutseyir.com/api/tasinmaz-satislari'+q);
const row={id:'1',baslik:'Arsa satışı',url:'https://www.ihalesoft.com/ihale/arsa-1',kurum:'Belediye',il:'Antalya',ilce:'Manavgat',tur:'satis',kategoriler:['gayrimenkul_satis'],ihale_tarihi:'2027-02-01T12:00:00+03:00',kaynak_url:'https://www.ilan.gov.tr/ilan/1',bedel:500};
test('filters, known fields, and safe links',async()=>{
 const response=await saleListings(req('?il=Antalya&q=arsa&sayfa=2'),async url=>{
  const u=new URL(url);assert.equal(u.hostname,'www.ihalesoft.com');assert.equal(u.searchParams.get('kategori'),'gayrimenkul_satis');assert.equal(u.searchParams.get('tur'),'satis');assert.equal(u.searchParams.get('il'),'antalya');assert.equal(u.searchParams.get('q'),'arsa');assert.equal(u.searchParams.get('sayfa'),'2');
  return Response.json({toplam:24,sayfa_sayisi:2,ihaleler:[row,row,{...row,id:'2',url:'javascript:alert(1)'},{...row,id:'3',kaynak_url:'javascript:alert(1)'},{...row,id:'4',tur:'kiralama'}]});
 });
 assert.equal(response.status,200);const data=await response.json();assert.equal(data.total,24);assert.equal(data.items.length,2);assert.equal(data.items[1].sourceUrl,null);assert.equal(data.items[0].bedel,undefined);
});
test('invalid page, method and upstream failure',async()=>{
 assert.equal((await saleListings(req('?sayfa=-1'))).status,400);
 assert.equal((await saleListings(new Request(req().url,{method:'POST'}))).status,405);
 assert.equal((await saleListings(req(),async()=>Response.json({error:'bad'}))).status,502);
 assert.equal((await saleListings(req(),async()=>{throw Error()})).status,502);
});

import {snapshotListings} from '../lib/sale-listings-snapshot.mjs';
test('snapshot filters city and keywords and paginates',()=>{const snap={retrievedAt:'2026-12-29',items:[{...row,title:'Satılık arsa',city:'İstanbul'},{...row,title:'Ev',city:'Antalya'}]};const result=snapshotListings(snap,new URLSearchParams('il=istanbul&q=arsa'));assert.equal(result.total,1);assert.equal(result.snapshot,true);assert.equal(snapshotListings(snap,new URLSearchParams('sayfa=0')),null)});

import {listingSourceGroup} from '../lib/listing-source-groups.mjs';
test('rental requests use the documented rental category',async()=>{
 const r=await saleListings(req('?tur=kiralama'),async url=>{const u=new URL(url);assert.equal(u.searchParams.get('kategori'),'gayrimenkul_kira');assert.equal(u.searchParams.get('tur'),'kiralama');return Response.json({toplam:1,sayfa_sayisi:1,ihaleler:[{...row,tur:'kiralama',kategoriler:['gayrimenkul_kira'],kurum_tip:'belediye'}]})});
 assert.equal(r.status,200);const j=await r.json();assert.equal(j.items[0].listingType,'kiralama');assert.equal(j.items[0].agencyType,'belediye');
 assert.equal((await saleListings(req('?tur=invalid'))).status,400);
});
test('source groups are conservative and old sale-only snapshots still work',()=>{
 assert.equal(listingSourceGroup({agency:'Ankara Büyükşehir Belediyesi',agencyType:'buyuksehir'}),'belediye');
 assert.equal(listingSourceGroup({agency:'Milli Emlak Müdürlüğü'}),'hazine');
 assert.equal(listingSourceGroup({title:'Ankara İcra Dairesi satış ilanı'}),'icra');
 assert.equal(listingSourceGroup({agency:'Ziraat Bankası A.Ş.'}),'banka');
 assert.equal(listingSourceGroup({agency:'Toplu Konut İdaresi Başkanlığı'}),'toki');
 assert.equal(listingSourceGroup({agency:'Orman Genel Müdürlüğü'}),'');
 const items=[{id:'a',city:'Antalya',agency:'Manavgat Belediyesi',title:'Arsa'},{id:'b',city:'Antalya',agency:'Manavgat Belediyesi',listingType:'kiralama',title:'İşyeri'},{id:'c',city:'Antalya',agency:'Milli Emlak',listingType:'satis',title:'Arsa'}];
 const snapshot={items,retrievedAt:'2026-12-29'};
 assert.equal(snapshotListings(snapshot,new URLSearchParams('il=Antalya&kaynak=belediye')).total,1);
 assert.equal(snapshotListings(snapshot,new URLSearchParams('tur=kiralama&kaynak=belediye')).items[0].id,'b');
 assert.equal(snapshotListings(snapshot,new URLSearchParams('tur=satis')).total,2);
 assert.equal(snapshotListings(snapshot,new URLSearchParams('kaynak=unknown')),null);
});

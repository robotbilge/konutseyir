import {useEffect,useState} from 'react';
import {Header,Footer} from '../../components/site-chrome';
import './listings.css';
import {snapshotListings} from '../../lib/sale-listings-snapshot.mjs';

type Listing={id:string;title:string;url:string;agency:string;city:string;district:string;publishedAt:string|null;saleDate:string|null;sourceUrl:string|null};
type Result={total:number;pages:number;page:number;items:Listing[];retrievedAt:string;snapshot?:boolean};
const provinces='Adana|Adıyaman|Afyonkarahisar|Ağrı|Aksaray|Amasya|Ankara|Antalya|Ardahan|Artvin|Aydın|Balıkesir|Bartın|Batman|Bayburt|Bilecik|Bingöl|Bitlis|Bolu|Burdur|Bursa|Çanakkale|Çankırı|Çorum|Denizli|Diyarbakır|Düzce|Edirne|Elazığ|Erzincan|Erzurum|Eskişehir|Gaziantep|Giresun|Gümüşhane|Hakkari|Hatay|Iğdır|Isparta|İstanbul|İzmir|Kahramanmaraş|Karabük|Karaman|Kars|Kastamonu|Kayseri|Kırıkkale|Kırklareli|Kırşehir|Kilis|Kocaeli|Konya|Kütahya|Malatya|Manisa|Mardin|Mersin|Muğla|Muş|Nevşehir|Niğde|Ordu|Osmaniye|Rize|Sakarya|Samsun|Siirt|Sinop|Sivas|Şanlıurfa|Şırnak|Tekirdağ|Tokat|Trabzon|Tunceli|Uşak|Van|Yalova|Yozgat|Zonguldak'.split('|').sort((a,b)=>a.localeCompare(b,'tr'));
const fmt=(v:string|null)=>v?new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeZone:'Europe/Istanbul'}).format(new Date(v)):'Belirtilmemiş';
export default function SaleListings(){
 const [city,setCity]=useState(''),[query,setQuery]=useState('');
 const [filter,setFilter]=useState({city:'',query:'',page:1,revision:0});
 const [result,setResult]=useState<Result|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 useEffect(()=>{
  const ctrl=new AbortController();setLoading(true);setError('');setResult(null);
  const params=new URLSearchParams({sayfa:String(filter.page)});
  if(filter.city)params.set('il',filter.city);if(filter.query)params.set('q',filter.query);
  fetch('/api/tasinmaz-satislari?'+params,{signal:ctrl.signal}).then(async response=>{
    if(!response.ok)throw Error();const data=await response.json();if(!Array.isArray(data.items))throw Error();return data as Result;
  }).catch(async error=>{if(ctrl.signal.aborted)throw error;const response=await fetch('/data/tasinmaz-satislari.json',{signal:ctrl.signal});if(!response.ok)throw error;const data=snapshotListings(await response.json(),params);if(!data)throw error;return data as Result;}).then(data=>{if(!ctrl.signal.aborted)setResult(data)}).catch(()=>{if(!ctrl.signal.aborted)setError('Satış ilanları şu anda alınamadı. Lütfen tekrar deneyin.')}).finally(()=>{if(!ctrl.signal.aborted)setLoading(false)});
  return()=>ctrl.abort();
 },[filter]);
 const apply=(c:string,q:string)=>setFilter(previous=>({city:c,query:q.trim(),page:1,revision:previous.revision+1}));
 const changePage=(page:number)=>{setFilter(previous=>({...previous,page}));document.getElementById('ilan-sonuclari')?.scrollIntoView({block:'start'});};
 return <><Header back/><main className="inner sale-page">
  <section className="sale-intro"><p className="eyebrow">TAŞINMAZ SATIŞ DUYURULARI</p><h1>Satılık ev, arsa ve diğer taşınmazlar</h1><p>İhale ve satış duyurularını il ve anahtar kelimeyle arayın; ayrıntıları ilan kaynağından doğrulayın.</p></section>
  <form className="sale-filters" onSubmit={e=>{e.preventDefault();apply(city,query)}}>
    <label>İl<select value={city} onChange={e=>setCity(e.target.value)}><option value="">Tüm Türkiye</option>{provinces.map(p=><option key={p}>{p}</option>)}</select></label>
    <label>İlan ara<input value={query} onChange={e=>setQuery(e.target.value)} maxLength={100} placeholder="Örn. arsa, daire, tarla"/></label>
    <button className="primary-link" type="submit">İlanları ara</button>
    <button className="sale-reset" type="button" onClick={()=>{setCity('');setQuery('');apply('','')}}>Temizle</button>
  </form>
  <div className="sale-shortcuts" aria-label="Hızlı arama">{['Daire','Arsa','Tarla','İşyeri'].map(q=><button key={q} type="button" onClick={()=>{setQuery(q);apply(city,q)}} aria-pressed={filter.query===q}>{q}</button>)}</div>
  <aside className="sale-note"><strong>Kaynak ve kapsam:</strong> İlanlar <a href="https://www.ihalesoft.com/webmaster" target="_blank" rel="noopener noreferrer">İhaleSoft</a> ücretsiz veri servisi üzerinden gelir. Tüm emlak piyasasını kapsamaz; fiyat ve alan bu serviste garanti edilmediği için gösterilmez. Satışın geçerliliğini, fiyatı, şartnameyi ve başvuru koşullarını asıl kaynaktan kontrol edin.</aside>
  <section id="ilan-sonuclari" aria-labelledby="sale-results-heading" aria-busy={loading}>
   <h2 id="sale-results-heading">Satış ilanları{result?' · '+result.total.toLocaleString('tr-TR'):''}</h2>
   <div role="status" aria-live="polite">{loading?'İlanlar yükleniyor…':error||(!result?.items.length?'Bu aramada gösterilecek ilan bulunamadı.':'')}</div>
   {error&&<button className="primary-link" type="button" onClick={()=>setFilter(f=>({...f,revision:f.revision+1}))}>Tekrar dene</button>}
   {result&&<><p className="sale-update">{result.snapshot?'Son doğrulanmış kaynak kopyası: ':'Kaynak sorgulama: '}{new Intl.DateTimeFormat('tr-TR',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Istanbul'}).format(new Date(result.retrievedAt))}</p>
   <div className="sale-grid">{result.items.map(item=><article className="sale-card" key={item.id}>
    <p className="sale-location">{[item.city,item.district].filter(Boolean).join(' / ')||'Konum belirtilmemiş'}</p>
    <h3>{item.title}</h3><p className="sale-agency">{item.agency||'Kurum belirtilmemiş'}</p>
    <dl><div><dt>Yayın tarihi</dt><dd>{fmt(item.publishedAt)}</dd></div><div><dt>İhale / satış tarihi</dt><dd>{fmt(item.saleDate)}</dd></div></dl>
    <div className="sale-links"><a href={item.url} target="_blank" rel="noopener noreferrer">İhaleSoft ilanı ↗</a>{item.sourceUrl&&<a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Asıl kaynak ↗</a>}</div>
   </article>)}</div>
   {result.pages>1&&<nav className="sale-pagination" aria-label="İlan sayfaları"><button type="button" disabled={filter.page<=1} onClick={()=>changePage(filter.page-1)}>Önceki</button><span>{filter.page} / {result.pages}</span><button type="button" disabled={filter.page>=result.pages} onClick={()=>changePage(filter.page+1)}>Sonraki</button></nav>}</>}
  </section>
  <section className="sale-analysis"><h2>İlanı buldunuz, şimdi değerlendirin</h2><p>Asıl ilandan doğruladığınız bedel ve alan bilgilerini kullanarak hesaplama yapın.</p><div><a className="primary-link" href="/ev-analizi/">Konut analizi</a><a className="primary-link" href="/arsa-analizi/">Arsa analizi</a><a href="/resmi-kontroller/">Resmî kontroller →</a></div></section>
 </main><Footer/></>
}

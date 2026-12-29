import {useEffect,useState} from 'react';
type HomeCase={city:string;price:number;net:number;gross:number;rent:number};
const key='konutseyir:decision-homes:v2';
const fmt=(n:number)=>Number.isFinite(n)?n.toLocaleString('tr-TR',{maximumFractionDigits:2}):'—';
function valid(v:any):v is HomeCase{return !!v&&typeof v.city==='string'&&['price','net','gross','rent'].every(k=>typeof v[k]==='number'&&Number.isFinite(v[k])&&v[k]>=0)&&v.price>0&&(v.net>0||v.gross>0)&&(!v.net||!v.gross||v.net<=v.gross)}
export function SavedHomes({current,onLoad}:{current:HomeCase;onLoad:(v:HomeCase)=>void}){
 const [homes,setHomes]=useState<HomeCase[]>([]),[message,setMessage]=useState('');
 useEffect(()=>{try{const parsed=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(parsed))setHomes(parsed.filter(valid).slice(0,3))}catch{}},[]);
 function save(next:HomeCase[]){setHomes(next);try{localStorage.setItem(key,JSON.stringify(next));setMessage('Bu tarayıcıda kaydedildi.')}catch{setMessage('Tarayıcıda kayıt yapılamadı; bu oturumda karşılaştırabilirsiniz.')}}
 const rows=[
  {label:'İl',value:(h:HomeCase)=>h.city},
  {label:'İlan fiyatı (TL)',value:(h:HomeCase)=>fmt(h.price)},
  {label:'Net alan (m²)',value:(h:HomeCase)=>h.net?fmt(h.net):'—'},
  {label:'Brüt alan (m²)',value:(h:HomeCase)=>h.gross?fmt(h.gross):'—'},
  {label:'Brüt m² fiyatı (TL)',value:(h:HomeCase)=>h.gross?fmt(h.price/h.gross):'—'},
  {label:'Aylık kira (TL)',value:(h:HomeCase)=>h.rent?fmt(h.rent):'—'},
  {label:'Yıllık brüt kira getirisi',value:(h:HomeCase)=>h.rent?'%'+fmt(h.rent*12/h.price*100):'—'},
  {label:'Basit geri dönüş (yıl)',value:(h:HomeCase)=>h.rent?fmt(h.price/(h.rent*12)):'—'}
 ];
 return <section className="ux-saved-homes" aria-labelledby="saved-homes-title"><h3 id="saved-homes-title">Konut karar dosyam</h3><p>En fazla üç konutu bu cihazda kaydedip aynı ölçülerle karşılaştırın. Üyelik gerekmez; bu bilgiler sunucuya gönderilmez.</p><button className="ux-secondary" type="button" disabled={!valid(current)||homes.length>=3} onClick={()=>{if(!valid(current)||homes.length>=3)return;if(homes.some(h=>JSON.stringify(h)===JSON.stringify(current))){setMessage('Bu konut zaten kayıtlı.');return}save([...homes,current])}}>Bu konutu kaydet ({homes.length}/3)</button><p role="status">{message}</p>{homes.length>0&&<><div className="ux-table-scroll" tabIndex={0} role="region" aria-label="Kaydedilen konutların karşılaştırması"><table><thead><tr><th scope="col">Gösterge</th>{homes.map((_,i)=><th scope="col" key={i}>Konut {i+1}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.label}><th scope="row">{row.label}</th>{homes.map((h,i)=><td key={i}>{row.value(h)}</td>)}</tr>)}<tr><th scope="row">İşlem</th>{homes.map((h,i)=><td key={i}><button type="button" className="ux-secondary" onClick={()=>onLoad(h)}>Aç</button><button type="button" className="ux-secondary" onClick={()=>save(homes.filter((_,index)=>index!==i))}>Kaldır</button></td>)}</tr></tbody></table></div><p><small>Brüt getiri ve geri dönüş, vergi, boş kalma, gider ve finansmanı içermez. İl göstergesi veya ekspertiz değildir.</small></p><button className="ux-secondary" type="button" onClick={()=>window.print()}>Yazdır / PDF kaydet</button></>}</section>
}

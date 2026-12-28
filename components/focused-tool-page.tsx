import {ToolEditorial} from './tool-editorial';
import {Header,Footer} from './site-chrome';

export const focusedTools=[
 {href:'/hesaplama/mevduat',label:'Net mevduat getirisi'},
 {href:'/karar-araclari',label:'Net satış tutarı'},
 {href:'/hesaplama/kira-carpani',label:'Kira çarpanı'},
 {href:'/hesaplama/kira-getirisi',label:'TCMB kira getirisi'} ,
 {href:'/hesaplama/net-kira',label:'Net kira getirisi'},
 {href:'/hesaplama/metrekare',label:'m² fiyatı'},
 {href:'/hesaplama/reel-getiri',label:'Reel konut getirisi'},
 {href:'/hesaplama/alim-maliyeti',label:'Toplam alım maliyeti'},
 {href:'/hesaplama/tapu-harci',label:'Tapu harcı'},
 {href:'/hesaplama/emlak-komisyonu',label:'Emlakçı komisyonu'},
 {href:'/hesaplama/kira-artis-orani',label:'Kira artışı'},
 {href:'/hesaplama/altin-bazli-konut',label:'Konutun altın karşılığı'},
 {href:'/hesaplama/hisseli-tapu',label:'Hisseli tapu payı'}
];

export function FocusedToolPage({active,eyebrow,title,description,children,updatedAt}:{active:string,eyebrow:string,title:string,description:string,children:React.ReactNode,updatedAt?:string}){return <><Header back/><main className="inner focused-tool-page"><div className="page-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div><nav className="tool-jumps" aria-label="Konut hesaplama araçları">{focusedTools.map(tool=><a className={tool.href===active?'active':''} aria-current={tool.href===active?'page':undefined} href={tool.href} key={tool.href}>{tool.label}</a>)}</nav>{children}<ToolEditorial slug={active.split("/").at(-1)!} updatedAt={updatedAt}/><p className="tool-next"><a href="/ev-analizi">İlan fiyatını TCMB il göstergesiyle karşılaştır →</a></p></main><Footer/></>}

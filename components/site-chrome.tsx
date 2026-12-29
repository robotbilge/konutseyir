import {useState} from "react";
import {Menu,X,ArrowUpRight,ArrowLeft,Coins} from "lucide-react";
import {AnalyticsConsent} from './analytics-consent';

const navItems=[
 ["Konut Analizi","/ev-analizi/"],
 ["Arsa Analizi","/arsa-analizi/"],
 ["Satış İlanları","/tasinmaz-satislari/"],
 ["Hesaplamalar","/hesaplama/"],
 ["Karşılaştır","/karsilastir/"],
 ["Piyasa Verileri","/sehirler/"],
 ["Makaleler","/rehber/"]
];

function Brand({footer=false}:{footer?:boolean}){
 return <a className={footer?"brand footer-brand":"brand"} href="/" aria-label="KonutSeyir ana sayfa"><img className="brand-icon" src="/konutseyir-icon.svg?v=2" width="38" height="38" alt=""/><span className="brand-wordmark">Konut<b>Seyir</b></span></a>
}

export function Header({back=false}:{back?:boolean}){
 const[open,setOpen]=useState(false);
 return <header className="site-header">
  <div className="topbar">
   <div className="header-brand-block"><Brand/><span className="header-brand-tagline">Kamu Verileriyle Karar Destek Platformu</span></div>
   <button className="menu-button" type="button" aria-label={open?"Menüyü kapat":"Menüyü aç"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
   <nav className={open?"open":""} aria-label="Ana menü">{navItems.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
   <a className="network-link" href="https://altinseyir.com/hesaplama#araclar" target="_blank" rel="noopener noreferrer" title="Altın fiyatları ve altın hesaplama araçları"><Coins size={16}/> Altın araçları <ArrowUpRight size={14}/></a>
  </div>
  {back&&<div className="backbar"><button className="header-back" type="button" onClick={()=>{if(history.length>1)history.back();else location.assign('/')}}><ArrowLeft size={18}/> Geri</button></div>}
 </header>
}

export function InstagramLink(){
 return <a className="instagram-link" href="https://www.instagram.com/konutseyir/" target="_blank" rel="noopener noreferrer">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
   <rect x="2" y="2" width="20" height="20" rx="5"/>
   <circle cx="12" cy="12" r="4"/>
   <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
  Instagram @konutseyir
 </a>
}

export function Footer(){return <footer className="site-footer">
 <div className="footer-main">
  <div className="footer-intro">
   <Brand footer/>
   <p>Konut fiyatını değil, yatırım mantığını ölçen bağımsız karar destek platformu.</p>
   <a className="footer-email" href="mailto:iletisim@konutseyir.com">iletisim@konutseyir.com</a>
   <div className="footer-social"><InstagramLink/></div>
  </div>
  <div className="footer-nav">
   <div><strong>Hesap Araçları</strong><a href="/ev-analizi/">Konut yatırım analizi</a><a href="/arsa-analizi/">Arsa analizi</a><a href="/hesaplama/mevduat/">Net mevduat getirisi</a><a href="/kredi-hesaplama/#maksimum-butce">Bütçeye göre konut tutarı</a><a href="/hesaplama/kira-carpani/">Kira çarpanı</a><a href="/hesaplama/net-kira/">Net kira getirisi</a><a href="/hesaplama/kira-artis-orani/">Kira artış oranı</a><a href="/hesaplama/tapu-harci/">Tapu harcı</a><a href="/hesaplama/emlak-komisyonu/">Emlakçı komisyonu</a><a href="/kredi-hesaplama/">Konut kredisi</a></div>
   <div><strong>Araştırma</strong><a href="/tasinmaz-satislari/">Taşınmaz satış ilanları</a><a href="/karsilastir/">TÜİK geçmiş getirileri</a><a href="/hesaplama/altin-bazli-konut/">Konutun altın karşılığı</a><a href="/sehirler/">Şehir konut verileri</a><a href="/karar-araclari/#net-satis">Net satış tutarı</a><a href="/kontrol-listesi/">Alım kontrol listesi</a><a href="/kentsel-donusum/">Kentsel dönüşüm bütçesi</a><a href="/resmi-kontroller/">Resmî kontroller</a><a href="/rehber/">Makaleler</a><a href="/haberler">Emlak gündemi</a></div>
   <div><strong>KonutSeyir</strong><a href="/hakkimizda/">Hakkımızda</a><a href="/veri/">Veri kaynakları</a><a href="/yayin-ilkeleri/">Yayın ilkeleri</a><a href="/iletisim/">İletişim</a><a href="/gizlilik/">Gizlilik</a><a href="/cerez-politikasi/">Çerez politikası</a><a href="/kullanim-kosullari/">Kullanım koşulları</a><a href="/yatirim-tavsiyesi-degildir/">Yatırım tavsiyesi değildir</a></div>
  </div>
 </div>
 <div className="network-strip">
  <div><a className="network-site-link" href="https://konutseyir.com/" aria-label="KonutSeyir ana sayfası">konutseyir.com</a><a className="network-site-link" href="https://altinseyir.com/" target="_blank" rel="noopener noreferrer">altinseyir.com</a></div>
  <p>KonutSeyir ve AltınSeyir aynı bağımsız yayın ağı tarafından sunulur. KonutSeyir konut maliyeti, kira ve yatırım karşılaştırmalarına; AltınSeyir altın verileri ve hesaplamalarına odaklanır.</p>
 </div>
 <div className="footer-bottom"><small>© 2026 KonutSeyir</small><nav aria-label="Alt bağlantılar"><a href="/yayin-ilkeleri/">Hesaplama yöntemi</a><a href="/veri/">Veri kaynakları</a><a href="/gizlilik/">Gizlilik</a><a href="/cerez-politikasi/">Çerezler</a><a href="/cerez-politikasi/" data-seyir-preferences>Çerez tercihleri</a><a href="/kullanim-kosullari/">Kullanım koşulları</a><a href="/yatirim-tavsiyesi-degildir/">Yatırım tavsiyesi değildir</a></nav></div>
 <AnalyticsConsent/>
 </footer>}



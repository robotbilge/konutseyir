import '../app/urban-renewal.css';
import {hydrateRoot} from 'react-dom/client';
import {page} from './routes';
import '../app/globals.css';
import '../app/editorial.css';
import '../app/extended.css';
import '../app/audit.css';
import '../app/legal.css';
import '../app/analytics.css';
import './style.css';
import '../app/decision-tools.css';
import './brand.css';
import './ux-v2.css';
const retired=['#ev-al-kirala','#satici-referans','#ilan-yardimcisi','#kayitli-senaryolar'];
if(location.pathname.replace(/\/$/,'')==='/karar-araclari'&&location.hash==='#maksimum-butce')location.replace('/kredi-hesaplama#maksimum-butce');
else if(location.pathname.replace(/\/$/,'')==='/karar-araclari'&&retired.includes(location.hash))location.replace('/hesaplama');
else if(location.pathname==='/'&&['price','area','rent'].some(key=>Number(new URLSearchParams(location.search).get(key))>0))location.replace('/ev-analizi/'+location.search+'#ilan-analizi');
else page(location.pathname).then(element=>hydrateRoot(document.getElementById('root')!,element));


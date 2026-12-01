export function landAnalysis(input){
 const area=positive(input.area),price=positive(input.price);
 const askingM2=area&&price?price/area:null;
 const comparables=(input.comparables||[]).map((item,index)=>({index:index+1,label:String(item.label||'').trim(),area:positive(item.area),price:positive(item.price)})).filter(item=>item.area&&item.price).map(item=>({...item,priceM2:item.price/item.area}));
 const prices=comparables.map(item=>item.priceM2).sort((a,b)=>a-b);
 const median=prices.length?prices.length%2?prices[(prices.length-1)/2]:(prices[prices.length/2-1]+prices[prices.length/2])/2:null;
 const difference=askingM2&&median?(askingM2/median-1)*100:null;
 const far=positive(input.far),taks=positive(input.taks);
 const buildable=area&&far?area*far:null;
 const footprint=area&&taks?area*taks:null;
 const discountLow=Math.max(0,Math.min(30,Number(input.discountLow)||0));
 const discountHigh=Math.max(discountLow,Math.min(30,Number(input.discountHigh)||0));
 const offerRange=median&&area&&comparables.length>=3?{low:median*area*(1-discountHigh/100),high:median*area*(1-discountLow/100)}:null;
 const risks=[];
 if(input.title==='unknown')risks.push('Tapu niteliği doğrulanmadı. Malik, takyidat, şerh ve pay oranını tapu kaydından kontrol edin.');
 if(input.title==='shared')risks.push('Hisseli tapu seçildi. Fiilî kullanım alanı ile tapudaki pay aynı şey değildir; satış/paydaş ve kullanım koşullarını doğrulayın.');
 if(input.title==='allotment')risks.push('Kooperatif/üyelik kaydı seçildi. Tapu devri ve üyelik haklarını belge üzerinden ayrıca inceleyin.');
 if(input.zoning==='unknown')risks.push('İmar durumu bilinmiyor. Parsel alanından yapılaşma hakkı çıkarılamaz; güncel imar durum belgesini belediyeden alın.');
 if(input.zoning==='none'||input.kind==='tarla')risks.push('İmar veya taşınmaz niteliği yapılaşmayı sınırlandırabilir. Tarla bilgisi tek başına yapı izni anlamına gelmez.');
 if(area&&area<100)risks.push('Küçük parsellerde asgari parsel, yola cephe ve plan notları yapılaşma hakkını etkileyebilir.');
 if(comparables.length<3)risks.push('Karşılaştırma için en az 3 benzer parsel girilmedi. Gösterilen emsal sonucu sınırlı/yön göstericidir.');
 return {askingM2,comparables,median,lowest:prices[0]??null,highest:prices.at(-1)??null,difference,buildable,footprint,offerRange,risks};
}
function positive(value){const number=Number(String(value??'').replace(',','.'));return Number.isFinite(number)&&number>0?number:null}

export const prepaidRentGuide={
 slug:'yillik-pesin-kira-indirimi-bugunku-deger',
 title:'Yıllık peşin kirada %10 indirim neden yetmeyebilir?',
 summary:'Aylık kira ile yıllık peşin tutarı aynı tarihte karşılaştırın. 30 bin TL kira örneğinde ödeme günü, alternatif net oran ve hazır nakdin indirim hesabını nasıl değiştirdiğini görün.',
 publishedAt:'2026-12-13',updatedAt:'2026-12-13',
 body:['Kira pazarlığında yıllık peşin ödeme karşılığında indirim teklif edilirse, yalnız on iki aylık toplamı karşılaştırmak yeterli olmayabilir. Türkiye Gazetesi’nin 13 Aralık 2026 tarihli haberi ilanlardaki indirimleri gündeme taşıyor; bu yazı haberdeki ilan örneklemini kendi evinizin pazarlık oranı saymıyor. TCMB’nin 10 Aralık kararında politika faizi yüzde 36’da tutuldu. Bu oran da sizin net yatırım getiriniz değildir. Burada kira indirimini, farklı tarihlerde çıkan paranın bugünkü değeri ve nakit ihtiyacı üzerinden, tamamen öğretici varsayımlarla inceliyoruz.']
};
export const prepaidRentSections=[
 {heading:'Önce ödeme takvimini sözleşmeden çıkarın',paragraphs:[
 'Türk Borçlar Kanunu’nun 314. maddesi, aksi sözleşme veya yerel âdet bulunmadığında kira ve gerekiyorsa yan giderler için ay sonunu esas alır. Dolayısıyla her kiracı ay başında öder gibi bir genelleme yapmayın. Aşağıdaki ilk örnekte, sözleşmenin ödemeleri ay başına koyduğunu özellikle varsayıyoruz: ilk kira bugün, kalan on bir kira izleyen ayların başında ödeniyor.',
 'Peşin seçenek ise aynı on iki aylık kullanım dönemini kapsıyor ve tamamı bugün ödeniyor. Aidat, depozito, taşınma ve diğer giderleri iki seçenekte eşit kabul edip karşılaştırmanın dışında tutuyoruz. Kapsam veya kullanım süresi farklıysa önce bunları eşitleyin. Bu hesap, sonraki kira yılındaki yenileme bedelini veya hukuki bir uyuşmazlığın sonucunu belirlemez.'
 ]},
 {heading:'Nominal hesap: 360 bin TL yerine 324 bin TL',paragraphs:[
 'Aylık kirayı 30.000 TL ve ilk on iki ay boyunca sabit kabul edelim. Aylık ödeme seçeneğinin nominal toplamı 30.000 × 12 = 360.000 TL’dir. Tamamen varsayımsal yüzde 10 peşin indirimde bugün ödenecek tutar 360.000 × 0,90 = 324.000 TL olur. Aradaki 36.000 TL nominal farktır; ancak aylık seçenekte bütün 360.000 TL bugün elinizden çıkmaz.',
 'Bu zaman farkını değerlendirmek için aylık net yüzde 2 alternatif oran varsayıyoruz. Bu oran mevduat teklifi, gelecekte elde edileceği bilinen getiri veya TCMB politika faizinin aya bölünmüş hali değildir. Vergi ve giderlerden sonra aynı süre boyunca kullanılabilir olduğu kabul edilen öğretici bir iskonto girdisidir. Gerçek üründe vade, kesinti, oran değişikliği ve paraya erişim koşulları ayrıca kontrol edilmelidir.'
 ]},
 {heading:'Bugünkü değer: Aynı tarihe getirince fark küçülür',paragraphs:[
 'Aylık kira T, aylık net iskonto oranı r ve ödeme sırası k olsun. Ay başı ödemeler için bugünkü değer, T × toplam[1 / (1 + r) üzeri k] formülüyle hesaplanır; k sıfırdan on bire gider. İlk 30.000 TL bugün ödendiğinden iskonto edilmez. Bir ay sonraki ödeme 1,02’ye, iki ay sonraki 1,02’nin karesine bölünür; aynı işlem son takside kadar sürer.',
 'T = 30.000 TL ve r = 0,02 ile aylık ödemelerin bugünkü toplamı yaklaşık 323.605 TL çıkar. Bugün ödenecek 324.000 TL peşin tutar bunun yaklaşık 395 TL üzerindedir. Yani nominal olarak 36.000 TL düşük görünen seçenek, bu özel varsayımlarda bugünkü değer bakımından hafifçe daha pahalıdır. Bu, kesin kayıp veya aylık ödemenin herkes için üstün olduğu sonucu değildir; karşılaştırmanın oran ve takvime duyarlı olduğunu gösterir.'
 ]},
 {heading:'Başabaş indirim ve ödeme gününün etkisi',paragraphs:[
 'Aynı varsayımlarda başabaş indirim = 1 − bugünkü değer / nominal toplam olarak bulunur. Sonuç yaklaşık yüzde 10,11’dir. Peşin tutarın matematiksel olarak daha düşük olması için indirim bu eşiği aşmalıdır; yuvarlama ve diğer giderler ayrıca değerlendirilir. Örneğin yüzde 15 indirimde peşin ödeme 306.000 TL olur; aylık seçeneğin bugünkü değerine göre fark yaklaşık 17.605 TL’dir. Bu fark garanti edilmiş yatırım kazancı değildir.',
 'Ödeme ay sonunda başlıyorsa ilk kira da bir ay ileri gider. Aynı yüzde 2 varsayımında bugünkü toplam yaklaşık 317.260 TL’ye iner; ay başındaki 323.605 TL ile aynı değildir. Aylık net oranı sıfır kabul ederseniz bugünkü değer 360.000 TL olur ve yüzde 10 indirim nominal 36.000 TL farkı korur. Bu nedenle sözleşmedeki günü ve sizin gerçekten kullanabileceğiniz alternatifi değiştirmeden eşik hesabını kopyalamayın.'
 ]},
 {heading:'Nakit ve belge kontrolü sonucu değiştirebilir',paragraphs:[
 'Peşin ödeme için borçlanmanız gerekiyorsa, bu borcun ücretleriyle birlikte ödeme planını da karşılaştırmaya ekleyin. Bir yıllık kirayı ödediğinizde geriye kalan nakit; depozito, taşınma ve beklenmedik giderler için yeterli mi? Matematiksel avantaj küçükken paraya erişimi kaybetmek kararınızı değiştirebilir. İndirim oranını büyütmek amacıyla acil durum birikimini iki kez kullanılabilir saymayın.',
 'Yazılı mutabakatta kapsanan başlangıç ve bitiş tarihlerini, toplam bedeli, ödeme gününü ve hangi ayların ödendiğini netleştirin. Banka ödeme açıklamasını bu dönemle eşleştirin. Erken ayrılma, teslim gecikmesi veya başka bir uyuşmazlıkta peşin tutarın nasıl ele alınacağını ayrıca değerlendirin; otomatik iade varsaymayın. Son karar için nominal toplam, bugünkü değer, kalan nakit ve sözleşme koşullarını birlikte okuyun. Bu çalışma kişisel yatırım tavsiyesi veya hukuki sonuç garantisi değildir.'
 ]}
];
export const prepaidRentEvidence={takeaways:[
 '30.000 TL aylık kirada %10 peşin indirim 324.000 TL yapar; 36.000 TL fark nominaldir.',
 'Ay başı ödeme ve aylık net %2 iskonto varsayımında aylık ödemelerin bugünkü değeri yaklaşık 323.605 TL, başabaş indirim yaklaşık %10,11’dir.',
 'Oran, ödeme günü, borçlanma gereği ve elde kalacak nakit değiştiğinde sonuç da değişir.'
],sources:[
 {label:'TCMB · 10 Aralık 2026, faiz kararı 2026-53',url:'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-53',scope:'Kontrol: 13 Aralık 2026. Bir hafta vadeli repo ihale faiz oranı yıllık %36’da sabit. Yazının finansal bağlamı; bu oran aylık net alternatif getiri veya kira indirimi olarak kullanılmadı.'},
 {label:'Çalışma ve Sosyal Güvenlik Bakanlığı · 6098 sayılı Türk Borçlar Kanunu',url:'https://www.csgb.gov.tr/Media/xgjbrxit/6098-say%C4%B1l%C4%B1-bor%C3%A7lar-kanunu.pdf',scope:'Kontrol: 13 Aralık 2026. Madde 314: aksi sözleşme veya yerel âdet yoksa ödeme zamanı. İlk örnekte ay başı ödeme sözleşme varsayımıdır; ay sonu ayrıca hesaplandı. Dosyanın güncel sözleşmeye uygulanması ve uyuşmazlık sonuçları ayrıca değerlendirilir.'},
 {label:'Türkiye Gazetesi · 13 Aralık 2026, kirada indirim gündemi',url:'https://www.turkiyegazetesi.com.tr/emlak/ev-sahipleri-kirada-indirime-gidiyor-1835419',scope:'Saat 02.05 yayın, 02.06 güncelleme. İkincil gündem kaynağı; özel ilan örneklemi bu makalede piyasa ortalaması sayılmadı, rakamları aktarılmadı. Peşin indirim ve iskonto örnekleri bağımsız varsayımlardır.'}
]};
export const prepaidRentWorkbook={question:'Peşin kira indirimi, sizin ödeme gününüz ve nakit alternatifinizle gerçekten avantajlı mı?',deliverable:'Aynı döneme ait aylık takvim, peşin tutar, varsayılmış net oran, bugünkü değer ve elde kalan nakit karşılaştırması.',rows:[
 {finding:'Sadece on iki aylık nominal toplam karşılaştırılmış.',evidence:'Sözleşmedeki ödeme günleri ve peşin tutar.',action:'Ödemeleri aynı tarihe getirin; ilk kiranın bugün mü ay sonunda mı olduğunu belirtin.'},
 {finding:'Politika faizi kişisel net getiri yerine yazılmış.',evidence:'Kullanılabilir alternatifin net oranı, vadesi ve kesintileri.',action:'Banka teklifini doğrulayın; bilinmeyen geleceği varsayım olarak işaretleyin.'},
 {finding:'Peşin ödeme sonrası gerekli nakit kalmıyor.',evidence:'Depozito, taşınma, borç ve acil durum bütçesi.',action:'Finansman giderini ve likidite ihtiyacını indirim hesabından ayrı kontrol edin.'}
]};

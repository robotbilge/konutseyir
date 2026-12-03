export const rentCpiGuide={
 slug:'kira-artisinda-hangi-tufe-satiri-aralik-2026',
 title:'Aralık kirasını hesaplarken hangi TÜFE satırını seçmelisiniz?',
 summary:'Aylık TÜFE, yıllık enflasyon ve 12 aylık ortalama aynı oran değildir. Veri dönemi ile yenileme tarihini ayırın; yanlış satırın kira bütçesine etkisini örnekle görün.',
 publishedAt:'2026-12-02',updatedAt:'2026-12-03',
 body:[
  'Güncellik notu — 3 Aralık 2026: Kasım TÜFE bülteni yayımlandı; on iki aylık ortalamalara göre değişim %31,13 oldu. Aşağıdaki metin 2 Aralık hazırlık aşamasını ve Ekim verisiyle satır seçimi örneğini korur; “henüz yayımlanmadı” ifadeleri o tarih içindir. Yeni dönem nakit hesabı için Makaleler’deki “Aralık kira artış sınırı %31,13” yazısını okuyun.',
  '2 Aralık 2026 itibarıyla TÜİK’in Kasım ayı TÜFE bülteni henüz yayımlanmadı. Son açıklanan Ekim bülteninde aylık değişim %2,58, yıllık değişim %29,77 ve on iki aylık ortalamalara göre değişim %31,23. Bunlar aynı tablodaki farklı ölçülerdir. %31,23’ü yeni açıklanmış Aralık kira artış oranı diye paylaşmak, veri dönemi ile uygulama takvimini karıştırır.',
  'TÜİK’in 3 Kasım tarihli bülteni, bir sonraki yayını 3 Aralık 2026 olarak duyuruyor; Anadolu Ajansının 29 Kasım ekonomi takvimi de bu tarihi doğruluyor. Açıklama öncesinde yapılabilecek yararlı iş oran tahmin etmek değil, doğru satırı seçen bir hesap dosyası hazırlamaktır. Bu yazı mevcut TL konut kirasının olağan yenileme kontrolünü ele alır; yeni kiracıya ilk fiyat belirleme, beş yıl sonrası kira tespiti ve bireysel uyuşmazlıklar ayrıca değerlendirilmelidir.'
 ]
};
export const rentCpiSections=[
 {heading:'Üç yüzde neden aynı şey değil?',paragraphs:[
  'Aylık değişim, genel tüketici fiyat endeksini bir önceki ayla karşılaştırır. Yıllık değişim aynı ayın bir yıl önceki seviyesine bakar. On iki aylık ortalamalara göre değişim ise son on iki aylık endeks ortalamasını önceki on iki aylık ortalamayla karşılaştırır. Bu nedenle yıllık enflasyon yavaşlarken ortalamalara göre değişimin daha yüksek olması tek başına bir hesap hatası değildir.',
  'On iki aylık ortalamayı bulmak için son yıllık enflasyon oranını on ikiye bölmeyin; aylık yüzdeleri de gelişigüzel toplayıp kullanmayın. Hesap ekranına TÜİK’in yayımladığı ilgili satırı, yüzde birimiyle aktarın. Genel TÜFE yerine gıda, konut harcama grubu veya çekirdek göstergelerden birini seçmek aynı hukuki referansı vermez. Endeksin puanı da kira artış yüzdesi değildir.'
 ]},
 {heading:'Sözleşmenin yenileme tarihi önce gelir',paragraphs:[
  'Türk Borçlar Kanunu’nun 344. maddesi, yenilenen dönem için kira bedeli anlaşmasında TÜFE’nin on iki aylık ortalamalara göre değişimini sınır olarak esas alır. Bu sınır, her sözleşmenin kendiliğinden en yüksek oranda artacağı anlamına gelmez. Önce geçerli sözleşme hükmünü ve tarafların anlaşmasını okuyun; daha düşük artış kararlaştırılan bir dosyayı yalnız açıklanan tavanı gördüğünüz için otomatik yükseltmeyin.',
  'Kira ödeme günü ile yeni kira döneminin başlangıcı farklı olabilir. Sözleşme başlangıcını, yenileme tarihini, mevcut aylık kira tutarını ve kullanılan bülteni aynı satıra yazın. Aralık ayına ilişkin yeni veri yayımlanmadan eski bülteni kesin yeni dönem oranı diye etiketlemeyin. Özellikle ayın ilk günlerindeki yenilemelerde dönem ve sözleşme uygulaması belirsizse karşı tarafa tek taraflı kesin tutar bildirmek yerine yazılı açıklama veya hukuki destek alın. Bu yazı belirli bir uyuşmazlık için ödeme tutarı belirlemiyor.'
 ]},
 {heading:'25.000 TL örneğinde yanlış satırın bedeli',paragraphs:[
  'Yalnız satır seçiminin aritmetik etkisini göstermek için mevcut kirayı 25.000 TL kabul edelim. Aşağıdaki hesap, Ekim 2026 bültenindeki geçmiş oranları karşılaştırır; Aralık için açıklanacak oranı tahmin etmez ve sözleşmenize uygulanacak kesin kira değildir. Formül: yeni aylık tutar = mevcut kira × (1 + oran / 100). Aidat, depozito ve başka ödemeler bu örneğe dahil değildir.',
  '%31,23 girilirse 25.000 × 1,3123 = 32.807,50 TL bulunur. Yıllık değişim olan %29,77 yanlışlıkla seçildiğinde sonuç 32.442,50 TL olur: aylık fark 365 TL, aynı tutarların on iki ay sürdüğü varsayımında toplam fark 4.380 TL’dir. Aylık %2,58 seçilirse sonuç 25.645 TL’ye iner. Buradaki 1,46 fark yüzde puandır; oranların birbirine göre yüzde değişimi değildir. Küçük görünen başlık farkı yıllık nakit planında ayrı bir kaleme dönüşebilir.'
 ]},
 {heading:'Tavan hesabı ile ödeme gücü hesabını ayırın',paragraphs:[
  'Öğretici örnekte aylık kira artışı 7.807,50 TL’dir. Hanenin kira ve ilave rezerv için ayırabildiği tutar 35.000 TL varsayılırsa kira sonrası 2.192,50 TL kalır. Bu rakam bir gelir yeterlilik standardı veya bankacılık ölçütü değildir. Aidat, ısınma ve diğer yaşam giderlerinin nereden karşılanacağı ayrıca gösterilmelidir; aynı rezervi hem taşınma hem kira artışı için iki kez saymayın.',
  'Malik açısından da brüt artış doğrudan net kazanç değildir. Tahsilat, boş kalma, bakım ve malike ait giderler ayrı hesaplanır. Kiracı açısından hukuki üst sınırın bilinmesi ödeme gücünü kanıtlamaz. İki tarafın da işine yarayan çıktı; mevcut kira, üzerinde uzlaşılan yeni tutar, başlangıç tarihi ve ödeme açıklamasının açık olduğu yazılı bir kayıt oluşturulmasıdır.'
 ]},
 {heading:'Yeni bülten geldiğinde beş kontrol yapın',paragraphs:[
  'Bir: TÜİK bağlantısını açıp bülten başlığını ve yayımlanma tarihini doğrulayın. İki: genel TÜFE tablosundaki on iki aylık ortalamalara göre değişim satırını seçin. Üç: yenileme dönemini ve sözleşme hükmünü kontrol edin. Dört: tutarı iki ondalığa yuvarlayıp eski kirayla çarpımı yeniden yapın. Beş: belgeyi ve hesap tarihini kaydedin; sosyal medyada tarihsiz dolaşan ekran görüntüsünü kaynak yerine kullanmayın.',
  'Beş yılı aşan veya beş yıldan sonra yenilenen sözleşmelerde kanunun kira tespitine ilişkin ayrı hükmü vardır; yalnız bu çarpım tablosu bütün sonucu belirlemez. Yabancı para sözleşmesi ve dava konusu dosyalar da basit tavan hesabına indirgenmemelidir. KonutSeyir kira artışı aracını hesap kontrolü için kullanın; açıklanmamış oran kutusunu tahminle doldurmayın ve sözleşme uyuşmazlığını hesap makinesiyle çözülmüş saymayın.'
 ]}
];
export const rentCpiEvidence={takeaways:[
 '2 Aralık itibarıyla Kasım TÜFE bülteni yayımlanmadı; resmî sonraki yayın tarihi 3 Aralık 2026.',
 'Ekim bültenindeki %2,58 aylık, %29,77 yıllık ve %31,23 on iki aylık ortalama farklı ölçülerdir; %31,23 yeni Aralık oranı değildir.',
 '25.000 TL geçmiş veri örneğinde %31,23 yerine %29,77 seçmek aylık 365 TL fark üretir; sözleşmeye uygulanacak kesin tutar bu örnekten çıkarılmaz.'
],sources:[
 {label:'TÜİK · Tüketici Fiyat Endeksi, Ekim 2026 (58291)',url:'https://veriportali.tuik.gov.tr/tr/press/58291',scope:'3 Kasım 2026 yayını. Türkiye genel TÜFE: aylık %2,58, yıllık %29,77, on iki aylık ortalama %31,23; birim yüzde. Sonraki bülten: 3 Aralık 2026. Kontrol: 2 Aralık 2026.'},
 {label:'Adalet Bakanlığı UYAP · Türk Borçlar Kanunu, madde 344',url:'https://mevzuat.adalet.gov.tr/mevzuat/103273',scope:'Konut ve çatılı işyeri kira yenilemesinde on iki aylık ortalama ölçütü; beş yıl sonrası kira tespiti ve yabancı para hükümleri ayrı. 2 Aralık 2026 kontrolü; kişisel hukuki görüş değildir.'},
 {label:'TCMB · Tüketici Fiyatları',url:'https://tcmb.gov.tr/wps/wcm/connect/TR/TCMB%2BTR/Main%2BMenu/Istatistikler/Enflasyon%2BVerileri/Tuketici%2BFiyatlari',scope:'TÜİK kaynaklı Türkiye fiyat endekslerinin aylık/yıllık değişimleri: Ekim 2026 %2,58/%29,77. Kira tavanı için on iki aylık ortalama tablosunun yerine geçmez.'},
 {label:'Anadolu Ajansı · Ekonomide yılın son ayı yoğun geçecek',url:'https://www.aa.com.tr/tr/ekonomi/ekonomide-yilin-son-ayi-yogun-gececek/4141840',scope:'29 Kasım 2026 haberi; Kasım TÜFE açıklamasının 3 Aralık tarihinin çapraz kontrolü. Makaledeki 25.000 TL kira ve 35.000 TL bütçe öğretici varsayımlardır.'}
]};
export const rentCpiWorkbook={question:'Kira hesabınızda doğru dönem, doğru TÜFE satırı ve doğru mevcut tutar birlikte kayıtlı mı?',deliverable:'Yenileme tarihi, sözleşme hükmü, bülten bağlantısı, seçilen oran ve kira sonrası rezervi içeren tek hesap dosyası.',rows:[
 {finding:'Yıllık enflasyon kira hesabına doğrudan yazılmış.',evidence:'Genel TÜFE tablosundaki on iki aylık ortalama satırı ve bülten tarihi.',action:'Döneme uygun veriyi doğrulayın; örnekteki aylık 365 TL fark mantığıyla hesabı yeniden yapın.'},
 {finding:'Eski veri yeni Aralık oranı diye kullanılıyor.',evidence:'3 Kasım Ekim bülteni ve 3 Aralık sonraki yayın duyurusu.',action:'Veri dönemi ve yayın tarihini ayrı kaydedin; açıklanmamış yeni oranı üretmeyin.'},
 {finding:'Hesaplanan tavan tek başına kesin borç sayılıyor.',evidence:'Sözleşme, yenileme tarihi, tarafların anlaşması ve varsa kira tespit dosyası.',action:'Sözleşmeye özgü uygulamayı kontrol edin; beş yıl ve uyuşmazlık durumlarında hukuki değerlendirme alın.'}
]};

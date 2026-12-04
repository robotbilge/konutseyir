export const landZoningGuide = {
  slug: 'arsa-imar-durumu-nasil-okunur',
  title: 'Arsa imar durumu nasıl okunur? Plan, not ve parsel kontrolü',
  summary: 'İmar sorgusunu yapılaşma izni sanmayın. Planın yürürlük durumunu, parseli ve belediyeden alınacak yazılı koşulları adım adım eşleştirin.',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  body: [
    'Bir parselin haritada boş görünmesi, üzerinde istediğiniz evi yapabileceğiniz anlamına gelmez. İlan açıklamasındaki “konut imarlı”, “villa imarlı” veya “yola cepheli” ifadelerini satın alma gerekçesi saymadan önce ada-parseli, yürürlükteki planı, plan notlarını ve yetkili idarenin yazılı imar durumunu aynı dosyada doğrulayın. Bu rehberdeki sıra, teknik ve hukuki incelemenin yerine geçmez; hangi soruları belgeyle yanıtlamanız gerektiğini gösterir.'
  ]
} as const;

export const landZoningSections = [
  { heading: '1. İlanı kadastro parseline bağlayın', paragraphs: [
    'Satıcıdan il, ilçe, mahalle, ada ve parsel numarasını yazılı alın. Parsel Sorgu’da konumu ve geometrisini inceleyin; çevredeki yol, komşu parsel ve ilan fotoğrafının aynı yeri gösterip göstermediğini kontrol edin. Harita üzerindeki çizim, mülkiyetin veya imar hakkının kesin kanıtı değildir. Tapu kaydını, malik ve yetki bilgisini Web Tapu veya tapu müdürlüğü üzerinden ayrıca doğrulayın.',
    'Örneğin ilan 600 m² diyorsa, tapu ve kadastro kaydındaki yüzölçümüyle karşılaştırın. Fark varsa metrekare fiyatını ilan alanına bölüp karar vermeyin; farkın nedeni, ölçüm tarihi ve varsa yola terk/ihdas işlemi yazılı açıklansın. Parsel birden çok malike aitse satıcının payı ile bütün parseli kullanma yetkisini birbirine karıştırmayın.'
  ], bullets: ['Ada-parsel bilgisini sözleşme öncesi alın.', 'Konum, yüzölçümü ve mülkiyet kontrolünü ayrı kaynaklardan yapın.', 'Eksik ya da uyuşmayan kayıtları “doğrulanmadı” olarak işaretleyin.'] },
  { heading: '2. Planın yürürlük durumunu ve plan notlarını okuyun', paragraphs: [
    'e-Plan’da askıdaki ve yürürlükteki planlar ayrı modüllerde görüntülenebilir. Askıdaki bir plan teklifi kesinleşmiş yapılaşma hakkı değildir. Planın onay ve yürürlük bilgisini, plan ölçeğini, kullanım kararını ve parseli etkileyen notları kontrol edin. Plan notları; çekme mesafesi, yükseklik, kullanım, terk ve uygulama koşullarına ilişkin kritik hükümler içerebilir.',
    'Bir plan paftasındaki renk veya lejant tek başına yeterli olmaz. Parsel sınırı birden fazla kullanım kararına denk gelebilir; 1/5000 nazım plan ile 1/1000 uygulama planı farklı ayrıntı düzeyindedir. Her ikisinin tarihini, onaylayan idareyi, varsa plan değişikliğini ve askı itirazı/mahkeme sürecini belediyeden doğrulayın. İnternet ekranında belge görünmüyorsa bu, imar hakkı yoktur veya vardır sonucunu tek başına vermez.'
  ], bullets: ['Yürürlükteki plan ile askıdaki planı ayırın.', 'Plan açıklama raporunu ve plan notlarını edinin.', 'Yetkili belediyeden plan tarihi ve geçerliliği hakkında yazılı teyit isteyin.'] },
  { heading: '3. Yapılaşma koşullarını gerçek parsel alanına uygulayın', paragraphs: [
    'İmar durumunda kullanım kararı, TAKS, KAKS/emsal, kat veya yükseklik sınırı, çekme mesafeleri ve özel hükümler bulunabilir. TAKS taban oturumuyla, emsal ise mevzuatta tanımlı emsale dahil alanla ilgilidir. Bu katsayıları arsa metrekareleriyle çarpmak yalnızca teorik brüt bir üst sınır üretir; net satılabilir alan, daire adedi veya kesin proje alanı vermez.',
    'Varsayımsal 500 m² parselde emsal 0,60 görünmesi, doğrudan 300 m² satılabilir konut alanı demek değildir. Yola terk sonrası net alan, çekme mesafeleri, otopark, ortak alanlar, kot, zemin koşulları, yangın/erişilebilirlik hükümleri ve plan notları uygulanabilir alanı değiştirir. Arsa Analizi aracındaki teorik kapasiteyi ön inceleme olarak kullanın; mimar ve harita mühendisine güncel belgeler üzerinden avan çalışma yaptırın.'
  ] },
  { heading: '4. Kapora öncesi yazılı cevap alın', paragraphs: [
    'Yetkili idareden tarih ve sayı taşıyan imar durumu/çap belgesini, yürürlükteki plan paftası ve notlarını, yol kotu ve terk bilgilerini isteyin. Parselde yapı ruhsatı bulunduğu söyleniyorsa ruhsatı veren idare, ruhsat tarihi, geçerliliği, proje eki ve ruhsatın mevcut durumunu kontrol edin. Eski ruhsatı yeni malik veya güncel proje için otomatik izin saymayın.',
    'Satış sözleşmesine, arsa bilgilerini ve belgelerin hangi tarihteki sürümünün esas alındığını açıkça yazın. İmar değişikliği, kamulaştırma, hisseli mülkiyet, sit/koruma, kıyı veya taşkın kısıtı gibi başlıkları ilgili kurumdan ayrıca sorgulayın. Bir belgeye ulaşılamıyorsa varsayım üzerinden kapora vermek yerine bağımsız şehir plancısı/mimar ve gayrimenkul hukuku uzmanından görüş alın.'
  ] },
  { heading: '5. Aynı bedeli farklı alan tanımlarıyla sınayın', paragraphs: [
    'Öğretici bir senaryoda satış bedeli 4.200.000 TL, kayıtlı parsel alanı 500 m² olsun. Bu tanımla arsa birim bedeli 8.400 TL/m² çıkar. Yetkili idare ve teknik çalışma sonucunda 80 m² alanın terk edileceğinin doğrulandığını ve hesapta kullanılacak net alanın 420 m² olduğunun yazılı teyit edildiğini varsayalım. Aynı satış bedeli net alan üzerinden 10.000 TL/m² olur. İki sayı farklı alan tanımlarını ölçer; tek başına piyasa rayici veya teklif edilmesi gereken fiyat değildir.',
    'Yalnız bu örnekte, yazılı koşulların emsal 0,60 katsayısını 420 m² net alana uygulattığını da varsayarsak teorik emsale dahil alan 252 m² bulunur. İlanın 500 × 0,60 = 300 m² hesabıyla aradaki fark 48 m²’dir. Bu, 252 m² büyüklüğünde bitmiş daire yapılabileceği veya satılabileceği anlamına gelmez. Emsal hesabının hangi alanı esas aldığı her parselde belgelerden doğrulanmalıdır; örnekteki terk miktarını başka arsaya taşımayın.',
    'Karşılaştırma dosyanızda satış bedeli, kayıtlı yüzölçümü, varsayılan veya doğrulanan terk, net alan ve katsayının kaynağı ayrı sütunlarda yer alsın. Harç, altyapı ve proje giderlerini ayrıca listeleyin. Belgeler farklı tarihlere aitse önce sürümleri eşitleyin; belirsiz bir alanı hesap tablosunda kesin veri gibi kullanmayın.'
  ] }
] as const;

export const landZoningEvidence = {
  takeaways: ['Askıdaki plan kesinleşmiş imar hakkı değildir; plan notları ve yetkili idare teyidi gerekir.', 'TAKS/KAKS ile bulunan teorik alan, satılabilir alan veya kesin ruhsat hakkı değildir.'],
  sources: [
    { label: 'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı · e-Plan Otomasyon Sistemleri', url: 'https://cbs.csb.gov.tr/e-plan-otomasyon-sistemleri-102080', scope: 'Askıdaki/yürürlükteki plan modülleri, imar durumu ve yapı ruhsatı sorgulama sistemlerinin kapsamı.' },
    { label: 'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı · İmar Durumu Bilgilendirme Modülü', url: 'https://akillisehirekosistem.csb.gov.tr/DataBank/Detail?dataBankDataTypeMId=3900360030003600&mId=33003200', scope: 'İmar sorgusunun ilgili kurumlarca yüklenen plan verisiyle bilgi amaçlı yapılaşma koşulları sunması; tek başına yetkili idare yazısı olmadığı sınırı.' },
    { label: 'Tapu ve Kadastro Genel Müdürlüğü · Parsel Sorgu', url: 'https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama', scope: 'Parselin harita konumu ve temel kadastro bilgileri; malik ve takyidat incelemesinin yerine geçmez.' },
    { label: '3194 sayılı İmar Kanunu · Bakanlık yayını', url: 'https://webdosya.csb.gov.tr/db/tabiat/icerikler/-mar_kanunu_1.5.3194-20200221092636.pdf', scope: 'İmar planı onay/yürürlük süreci ve yapılaşma işlemleri için mevzuat metni; işlem tarihinde güncel konsolide mevzuat ayrıca doğrulanmalıdır.' }
  ]
} as const;

export const landZoningWorkbook = { question: 'Kapora öncesi bu arsanın yapılaşma koşulunu hangi resmi belgelerle doğruladınız?', deliverable: 'Ada-parsel, yürürlükteki plan, plan notu ve yazılı idare teyidini eşleştiren ön inceleme dosyası.', rows: [
  { finding: 'İlan alanı ile kadastro yüzölçümü farklı.', evidence: 'Tapu kaydı, parsel sorgusu ve varsa terk/ihdas belgesi.', action: 'Net alanı ve farkın hukuki nedenini yazılı doğrulamadan fiyat kıyası yapmayın.' },
  { finding: 'Satıcı plan değişikliği olacağını söylüyor.', evidence: 'Askı ilanı, plan onay kararı ve yürürlük bilgisi.', action: 'Askı teklifini kesinleşmiş imar hakkı saymayın.' },
  { finding: 'KAKS çarpımıyla proje alanı sunuluyor.', evidence: 'Güncel imar durumu, plan notu, terk ve çekme mesafeleri.', action: 'Mimar/şehir plancısından parsel bazında ön çalışma alın.' }
] } as const;

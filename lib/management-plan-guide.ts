export const managementPlanGuide = {
  slug: 'ev-alirken-yonetim-plani-ve-apartman-kararlari',
  title: 'Ev alırken yönetim planı ve apartman kararları nasıl incelenir?',
  summary: 'Dairenin tapusu kadar ortak yaşam kurallarını da inceleyin: yönetim planı, karar defteri, bütçe ve yaklaşan büyük giderleri belge üzerinden kontrol edin.',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  body: [
    'Bir dairenin gerçek kullanım maliyetini yalnız ilan fiyatı ve aylık aidat belirlemez. Yönetim planı, kat malikleri kurulu kararları, işletme projesi ve devam eden işler; kullanım sınırlamalarını, aylık yükü ve yakın gelecekte çıkabilecek ortak giderleri gösterir. Bu belgeleri satıcı veya yönetimden istemek, bir hukuk incelemesinin yerine geçmez; satın alma öncesi hangi soruları yazılı sormanız gerektiğini netleştirir.'
  ]
} as const;

export const managementPlanSections = [
  { heading: 'Yönetim planını tapudaki bağımsız bölümle eşleştirin', paragraphs: [
    'Yönetim planı ana taşınmazın yönetim biçimini ve ortak alanların kullanımına ilişkin kuralları belirleyen temel belgelerdendir. Güncel ve tapu sicilinde bulunan sürümünü, bağımsız bölüm numarası ve ana taşınmaz bilgileriyle eşleştirin. Satıcının elindeki eski PDF veya ilan ekindeki özet, sonradan yapılan değişiklikleri göstermeyebilir.',
    'Plan içinde ortak alanların tahsisi, otopark ve depo kullanımı, ticari birimler, kısa süreli kullanım, evcil hayvan, dış cephe müdahalesi veya ortak tesislere erişimle ilgili hükümleri arayın. Her hükmün geçerliliğini kendi başınıza yorumlamayın; satın alma kararınızı etkileyen bir kural varsa tapu müdürlüğünden kayıt örneği ve gayrimenkul hukuku uzmanından görüş isteyin.'
  ], bullets: ['Tapudaki bağımsız bölüm numarasıyla daireyi eşleştirin.', 'Planın değişiklik ve tescil tarihlerini kontrol edin.', 'Kullanımınızı etkileyen hükümleri önceden yazılı sorun.'] },
  { heading: 'Karar defteri ve işletme projesiyle görünmeyen gideri arayın', paragraphs: [
    'Son kat malikleri kurulu kararlarını ve güncel işletme projesini inceleyin. Asansör yenilemesi, çatı/cephe onarımı, otopark su yalıtımı, güçlendirme araştırması veya ortak sistem değişikliği karara bağlandı mı? Teklif alındı mı, ödeme takvimi belirlendi mi, maliklerden tahsilat başladı mı? “Aidat 2.000 TL” cevabı, bu olağanüstü ödemeleri açıklamaz.',
    'Örneğin aylık aidat 2.000 TL olsa da kurulun 12 ay boyunca daire başı 3.000 TL ek ödeme kararı bulunduğunu varsayın. İlk yıl ortak gider bütçesi 24.000 TL değil 60.000 TL olur. Bu sadece örnek hesap; gerçek yükü bağımsız bölümün arsa payı ve kurul kararındaki dağıtım yöntemi belirler. Tahmini tutarı kira getirisi hesabınıza eklemeden önce karar ve tahakkuk belgesini görün.'
  ] },
  { heading: 'Borç ve devir tarihini yazılı teyit edin', paragraphs: [
    'Yönetimden bağımsız bölümün güncel aidat/ortak gider borç dökümünü ve yaklaşan tahsilatları yazılı isteyin. Satıcının “borç yok” beyanını, yönetim hesabındaki kayıtla karşılaştırın. Devirden önceki borcun kim tarafından kapatılacağı, anahtar teslim tarihi ve varsa aidat avansı satış protokolünde netleştirilsin.',
    'Kapora öncesi belgeleri alamıyorsanız bunu dosyanızda eksik olarak işaretleyin. Yönetim kararları, bağımsız bölümün hukuki ve mali durumunu tek başına kesinleştirmez; tapu, belediye/teknik dosya ve gerektiğinde uzman görüşüyle birlikte okunmalıdır.'
  ] },
  { heading: 'Net kira hesabına yalnız doğrulanmış kalemi alın', paragraphs: [
    'Kiraya vermeyi düşünüyorsanız kiracıya yansıtılan olağan giderlerle malikin üstlendiği ortak yatırım ve yenileme giderlerini ayırın. Aynı harcamayı hem yıllık işletme gideri hem de başlangıç tadilat bütçesinde iki kez saymayın. Ödeme payının nasıl belirlendiğini karar defteri, işletme projesi ve makbuz üzerinden kontrol edin.',
    'Bina yönetiminden belge alamamak tek başına kötü yönetim kanıtı değildir; ancak belirsizliği fiyat veya kira varsayımıyla gizlemeyin. Eksik kalemin olası nakit etkisini ayrı senaryo olarak yazın ve sözleşme öncesinde profesyonel hukuki inceleme alın.'
  ] }
] as const;

export const managementPlanEvidence = {
  takeaways: ['Yönetim planının güncel, tescilli sürümünü ve daire bilgisiyle eşleşmesini kontrol edin.', 'Karar defteri ve işletme projesi, rutin aidattan ayrı büyük giderleri gösterebilir.'],
  sources: [
    { label: '634 sayılı Kat Mülkiyeti Kanunu · Mevzuat Bilgi Sistemi', url: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.634.pdf', scope: 'Yönetim planı, kat malikleri kurulu, ortak gider ve yönetim kuralları için kanun metni; güncel değişiklikler resmi mevzuat kaydından kontrol edilmelidir.' },
    { label: 'Tapu ve Kadastro Genel Müdürlüğü · Web Tapu', url: 'https://webtapu.tkgm.gov.tr/', scope: 'Tapu işlemleri ve taşınmaz kayıtlarına erişim; malik yetkisiyle ilgili kayıt örneğinin işlem öncesi doğrulanması.' },
    { label: 'KonutSeyir · Net kira getirisi hesaplama', url: 'https://konutseyir.com/hesaplama/net-kira/', scope: 'Kullanıcının doğruladığı yıllık malik giderlerini kira nakit akışında tek kez değerlendirmek için araç; vergi beyannamesi veya hukuki görüş değildir.' }
  ]
} as const;

export const managementPlanWorkbook = { question: 'Satın alacağınız bağımsız bölümün düzenli ve yaklaşan ortak giderleri hangi belgede görünüyor?', deliverable: 'Yönetim planı, son kararlar ve güncel işletme projesini bağımsız bölüm bazında eşleştiren kontrol dosyası.', rows: [
  { finding: 'Aidat tutarı sözlü verildi.', evidence: 'Güncel işletme projesi ve yönetim hesabı dökümü.', action: 'Tutarı, dönemi ve malike ait kalemleri yazılı doğrulayın.' },
  { finding: 'Büyük onarım konuşuluyor.', evidence: 'Kat malikleri kurulu kararı, teklif ve ödeme planı.', action: 'Payınıza düşecek tutarı toplam alım maliyetine ayrı satırda ekleyin.' },
  { finding: 'Kullanım kuralı ilanla çelişiyor.', evidence: 'Tapuda kayıtlı güncel yönetim planı ve uzman görüşü.', action: 'Sözleşme öncesi kullanım hakkını yazılı netleştirin.' }
] } as const;

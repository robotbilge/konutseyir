# KonutSeyir · 1 Ocak 2027 yayın kaydı

## Makale
- Başlık: Kira istisnası 74 bin TL oldu: 2026 gelirine uygulanır mı?
- Canonical: https://konutseyir.com/rehber/2027-kira-istisnasi-74000-2026-geliri/
- 650 kelimelik özgün rehber. Güncel main, canlı arşiv ve açık PR'ler kontrol edildi; bugüne ait ikinci makale oluşturulmadı.
- PR: https://github.com/robotbilge/konutseyir/pull/135
- Üretim commit: 0557ee58c397621fabcd2e84856f0a2167fab5a6
- Üretim iş akışı: https://github.com/robotbilge/konutseyir/actions/runs/53132650629
- Sonuç: success. Typecheck, üretim build, 242/242 test, yerel UX, preview ve canlı SEO kontrolleri geçti. Depoda lint komutu tanımlı değil.
- Pages ve Worker başarılı. Makale HTTP 200, doğru canonical ve sitemap ile doğrulandı; sitemap 114 URL.
- Mevcut kart, Article/Breadcrumb, evidence ve workbook yapısı korunuyor; eski yazı tarihleri değiştirilmedi. Özgün temsili görsel, kaynaklar, örnek hesap ve bağlantılar tarayıcıda incelendi.

## Kaynak ve kapsam
- Resmî Gazete, 31.12.2026/33477, 5. Mükerrer; Gelir Vergisi Genel Tebliği 337, madde 3/2-b ve 6:
https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-20.pdf
- GİB gelir yılı tablosu:
https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fmesken-kira-gelirinde-istisna-tutarlari.pdf
- GİB kira rehberi, bölüm 5:
https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Ffileadmin%2Fbeyannamerehberi%2F2026%2F2026_Kira_Geliri.pdf
- AA 31.12.2026:
https://www.aa.com.tr/tr/ekonomi/yeni-yilda-uygulanacak-gelir-vergisi-tarifesi-ile-vergi-ve-harc-tutarlari-aciklandi-/4177386
- 2027 mesken kira geliri istisnası yıllık 74.000 TL; 2026 gelirine ait tutar 58.000 TL. Gelir yılı ile beyan yılı ayrıldı.
- İstisna hakkı varsayımıyla 2026 geliri 62.000 TL örneğinde gider öncesi aşan tutar 4.000 TL; bu tutar vergi borcu değildir. İstisna artışı doğrudan vergi tasarrufu sayılmadı.

## Web push
- Mevcut deploy-worker / Verify live guides and notify subscribers adımı başarılı.
- scripts/notify-guide-publications.mjs ve tekil kayıt mekanizması kullanıldı.
- newGuides: 1; configured: true; sent: 3; acceptedByPushService: 3; failed: 0; pending: 0; undelivered: 0.
- Hedef: https://konutseyir.com/rehber/2027-kira-istisnasi-74000-2026-geliri/
- Başlık makale konusudur; hedef makale canonical yoludur. Manuel ikinci push atılmadı.
- Servis kabulü cihazda kesin teslim garantisi değildir.

## Instagram
- Doğrulanan hesap: @konutseyir / 17841471336860196.
- Windsor okuma erişimi 6 bağlı hesap / Free plan 1 hesap kotası nedeniyle kesin hata verdi. Windsor üzerinden yayın yazma çağrısı yapılmadı.
- Metricool marka 8076399, networksData.instagramData=konutseyir ve Europe/Istanbul doğrulandı. Marka etiketi hedef hesap adı yerine kullanılmadı.
- Önce bugünün geçmişi, canlı profil ve planlar kontrol edildi; tek gönderi oluşturuldu.
- Metricool plan ID: 497588888 (Instagram medya ID değildir).
- Planlanan zaman: 01.01.2027 14:40 Europe/Istanbul.
- Durum: PUBLISHED.
- Gerçek permalink: https://www.instagram.com/p/Dhpt4BUjD6r/
- Kısa gönderi kimliği: Dhpt4BUjD6r. Sayısal Instagram medya ID analytics yanıtında henüz yok; uydurulmadı.
- Tarayıcıda @konutseyir, gerçek görsel, açıklama ve görünür AI content etiketi doğrulandı.
- isAiGenerated: true. Reklam bütçesi harcanmadı.
- JPEG: konutseyir-2027-01-01-kira-istisna.jpg, 1080×1350; yeni ikon, siyah #101010 ve turkuaz #0D9488 / #2DD4BF.
- Kalıcı yayın medyası: https://static.metricool.com/planner/202701/8076399-file-14738510196749428077.jpeg
- Alt metin: KonutSeyir, 1 Ocak 2027. Mesken kira geliri istisnası: 2027 geliri için 74.000 TL; 2026 geliri için 58.000 TL. Gelir yılı ile beyan yılı ayrılmalı, istisna koşulları ayrıca kontrol edilmeli. Temsili kış konutu masasında iki dosya, takvim, hesap makinesi ve anahtarlar. Rehber profildeki sitede Makaleler bölümünde.

## Açıklama
74 bin TL kira istisnası açıklandı. Peki 2026 geliriniz için de bu tutarı mı kullanacaksınız?

Gelir yılı ile beyan yılını karıştırmayın. 337 seri numaralı tebliğde 2027 takvim yılı mesken kira geliri istisnası 74.000 TL. GİB’in tablosunda 2026 gelirine ait tutar ise 58.000 TL.

Öğretici örnekte, istisna koşullarını sağlayan kişinin 2026 konut kirası toplamı 62.000 TL olsun. İlgili yılın tutarı çıkarıldığında gider öncesi 4.000 TL kalır. Bu tutar vergi borcu değildir. Yanlışlıkla 74.000 TL seçmek, ilk kontrolü yanıltır.

Önce gelirin yılını yazın, sonra o yıla ait resmî tutarı açın. İstisna hakkınızı ve toplam konut gelirinizi ayrıca kontrol edin; her daireye ayrı istisna uygulamayın.

Örnek hesap ve belge kontrol listesi için profildeki konutseyir.com bağlantısından Makaleler’e gidin.
https://konutseyir.com/rehber/2027-kira-istisnasi-74000-2026-geliri/

Kaynak: Resmî Gazete, 31.12.2026/33477, 5. Mükerrer; GİB. Görsel yapay zekâ ile üretilmiştir.

#KonutSeyir #KiraGeliri #Vergi #EvSahibi #Gayrimenkul #Konut #Emlak

## Metrikler ve tekrar kontrolü
- Bugünkü Instagram analytics rows=[] döndürdü; organik erişim sıfır kabul edilmedi.
- Profil bağlantısı tıklaması ve GA4 site oturumları doğrulanamadı; sıfır yazılmadı.
- Önceki günün DhnKOJ1DJbg gönderisi için bugün sayısal medya ID 18092542274713301 görüldü; bugünkü gönderiyle karıştırılmamalı.
- Tekrar çalışmada PUBLISHED kaydı ve gerçek permalink esas alınmalı. Aynı makale için ikinci Instagram veya manuel push oluşturulmamalı.

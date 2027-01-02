import {valuableHomeGuide,valuableHomeWorkbook} from './valuable-home-tax-2027';
import {rentExemptionGuide,rentExemptionWorkbook} from './rent-exemption-january-2027';
import {valueDataGuide,valueDataWorkbook} from './value-data-december-2026';
import {publicHousingRentGuide,publicHousingRentWorkbook} from './public-housing-rent-2027';
import {ePermitGuide,ePermitWorkbook} from './e-permit-december-2026';
import {regionalBudgetGuide,regionalBudgetWorkbook} from './regional-budget-december-2026';
import {projectProgressGuide,projectProgressWorkbook} from './project-progress-december-2026';
import {buyerInterestGuide,buyerInterestWorkbook} from './buyer-interest-december-2026';
import {rentReceiptsGuide,rentReceiptsWorkbook} from './rent-receipts-december-2026';
import {cashReserveGuide,cashReserveWorkbook} from './cash-reserve-december-2026';
import {transferFeesGuide,transferFeesWorkbook} from './transfer-fees-december-2026';
import {contractorCheckGuide,contractorCheckWorkbook} from './contractor-check-december-2026';
import {downPaymentInsuranceGuide,downPaymentInsuranceWorkbook} from './down-payment-insurance-december-2026';
import {saleWaitGuide,saleWaitWorkbook} from './sale-wait-december-2026';
import {rentPriceGapGuide,rentPriceGapWorkbook} from './rent-price-gap-december-2026';
import {renovationQuoteGuide,renovationQuoteWorkbook} from './renovation-quotes-december-2026';
import {mortgageShareGuide,mortgageShareWorkbook} from './mortgage-share-december-2026';
import {prepaidRentGuide,prepaidRentWorkbook} from './prepaid-rent-december-2026';
import {constructionCostGuide,constructionCostWorkbook} from './construction-cost-december-2026';
import {maintenanceReserveGuide,maintenanceReserveWorkbook} from './home-maintenance-december-2026';
import {creditCapacityGuide,creditCapacityWorkbook} from './credit-capacity-december-2026';
import {titleFeeYearendGuide,titleFeeYearendWorkbook} from './title-fee-yearend-december-2026';
import {downPaymentCashGuide,downPaymentCashWorkbook} from './down-payment-cash-december-2026';
import {mortgageWaitGuide,mortgageWaitWorkbook} from './mortgage-wait-december-2026';
import {rentalIncomeGuide,rentalIncomeWorkbook} from './social-rental-income-december-2026';
import {securePaymentGuide,securePaymentWorkbook} from './secure-payment-december-2026';
import {rentBudgetGuide,rentBudgetWorkbook} from './rent-budget-december-2026';
import {rentCpiGuide,rentCpiWorkbook} from './rent-cpi-december-2026';
import {repoPauseGuide,repoPauseWorkbook} from './repo-pause-november-2026';
import {buildingPermitsGuide,buildingPermitsWorkbook} from './building-permits-november-2026';
import {housingExpectationsGuide,housingExpectationsWorkbook} from './housing-expectations-november-2026';
import {socialRentalGuide,socialRentalWorkbook} from './social-rental-november-2026';
import {propertyTaxGuide,propertyTaxWorkbook} from './property-tax-november-2026';
import {newTenantRentGuide,newTenantRentGuideWorkbook} from './new-tenant-rent-guide';
import {prepaidHomeGuide,prepaidHomeGuideWorkbook} from './prepaid-home-guide';
import {mortgagedHomeGuide,mortgagedHomeGuideWorkbook} from './mortgaged-home-guide';
import {rentalExpenseGuide,rentalExpenseGuideWorkbook} from './rental-expense-guide';
import {sharedTitleGuide,sharedTitleGuideWorkbook} from './shared-title-guide';
import {shortStayGuide,shortStayGuideWorkbook} from './short-stay-guide';
import {duplicateListingGuide,duplicateListingGuideWorkbook} from './duplicate-listing-guide';
import {homeSaleTaxGuide,homeSaleTaxGuideWorkbook} from './home-sale-tax-guide';
import {refinanceGuide,refinanceGuideWorkbook} from './refinance-guide';
import {rentalMoveGuide,rentalMoveGuideWorkbook} from './rental-move-guide';
import {daskBudgetGuide,daskBudgetGuideWorkbook} from './dask-budget-guide';
import {appraisalGapGuide,appraisalGapGuideWorkbook} from './appraisal-gap-guide';
import {saleChainGuide,saleChainGuideWorkbook} from './sale-chain-guide';
import {installmentGuide,installmentGuideWorkbook} from './installment-guide';
import {energyGuide,energyGuideWorkbook} from './energy-guide';
import {urbanGuideWorkbook} from './urban-article';
import {urbanSlug} from './urban-sources';
import {landZoningGuide,landZoningWorkbook} from './land-zoning-guide';
import {managementPlanGuide,managementPlanWorkbook} from './management-plan-guide';
export type GuideWorkbook={question:string;deliverable:string;rows:readonly {finding:string;evidence:string;action:string}[]};
export const guideWorkbooks:Record<string,GuideWorkbook>={
 [valuableHomeGuide.slug]:valuableHomeWorkbook,
 [rentExemptionGuide.slug]:rentExemptionWorkbook,
 [valueDataGuide.slug]:valueDataWorkbook,
 [publicHousingRentGuide.slug]:publicHousingRentWorkbook,
 [ePermitGuide.slug]:ePermitWorkbook,
 [regionalBudgetGuide.slug]:regionalBudgetWorkbook,
 [projectProgressGuide.slug]:projectProgressWorkbook,
 [buyerInterestGuide.slug]:buyerInterestWorkbook,
 [rentReceiptsGuide.slug]:rentReceiptsWorkbook,
 [cashReserveGuide.slug]:cashReserveWorkbook,
 [transferFeesGuide.slug]:transferFeesWorkbook,
 [contractorCheckGuide.slug]:contractorCheckWorkbook,
 [downPaymentInsuranceGuide.slug]:downPaymentInsuranceWorkbook,
 [saleWaitGuide.slug]:saleWaitWorkbook,
 [rentPriceGapGuide.slug]:rentPriceGapWorkbook,
 [renovationQuoteGuide.slug]:renovationQuoteWorkbook,
 [mortgageShareGuide.slug]:mortgageShareWorkbook,
 [prepaidRentGuide.slug]:prepaidRentWorkbook,
 [constructionCostGuide.slug]:constructionCostWorkbook,
 [maintenanceReserveGuide.slug]:maintenanceReserveWorkbook,
 [creditCapacityGuide.slug]:creditCapacityWorkbook,
 [titleFeeYearendGuide.slug]:titleFeeYearendWorkbook,
 [downPaymentCashGuide.slug]:downPaymentCashWorkbook,
 [mortgageWaitGuide.slug]:mortgageWaitWorkbook,
 [rentalIncomeGuide.slug]:rentalIncomeWorkbook,
 [securePaymentGuide.slug]:securePaymentWorkbook,
 [rentBudgetGuide.slug]:rentBudgetWorkbook,
 [rentCpiGuide.slug]:rentCpiWorkbook,
 [repoPauseGuide.slug]:repoPauseWorkbook,
 [buildingPermitsGuide.slug]:buildingPermitsWorkbook,
 [housingExpectationsGuide.slug]:housingExpectationsWorkbook,
 [socialRentalGuide.slug]:socialRentalWorkbook,
 [propertyTaxGuide.slug]:propertyTaxWorkbook,
 'konut-kredisi-faiz-karsilastirmasi-kasim-2026-sigorta-maliyeti':{
 question:'İki bankanın konut kredisi teklifinden hangisi toplam nakit çıkışına göre avantajlı?',
 deliverable:'Aynı anapara ve vadede taksit, toplam ödeme, sigorta, tahsis ve ekspertiz masraflarını içeren karşılaştırma tablosu.',
 rows:[
 {finding:'Aylık faiz düşük ama sigorta primi bilinmiyor.',evidence:'Her iki kampanyanın yazılı ödeme planı ve poliçe primi/yenileme şartları.',action:'Toplam taksit ve sigorta giderlerini ayrı hesaplayın; poliçeyi sıfır masraf varsaymayın.'},
 {finding:'Taksit karşılaştırmasında farklı vadeler veya kredi tutarları kullanılmış.',evidence:'Bankaların tarihli ve imzalı kredi teklifleri.',action:'Aynı anapara ve vadeyi sağlayan tekliflerle yeniden karşılaştırın.'},
 {finding:'İlan edilmiş azami limit kesin kredi onayı gibi değerlendiriliyor.',evidence:'Banka ön değerlendirme ve ekspertiz koşulları, BDDK üst sınırı.',action:'Limit ile onayı ayırın, peşinat ve aylık nakit rezervi kontrolünü tamamlayın.'}
 ]},

 'konut-kredisi-yeni-duzenleme-2026-ikinci-ev':{
 question:'İkinci ev alımında hangi kredi-değer üst sınırı ve ne kadar nakit gerekir?',
 deliverable:'Mevcut konut sayısı, aile mülkiyeti, enerji sınıfı, ekspertiz değeri, kredi üst sınırı, peşinat ve banka tekliflerini içeren kontrol tablosu.',
 rows:[
 {finding:'Bir mevcut konutu olan kişi eski %75 indirimini uyguluyor.',evidence:'BDDK 11604 kararı ve kişi/eş/18 yaş altı çocukların tapu kayıtları.',action:'İki mevcut konut şartını kontrol edin; normal oranı ancak diğer koşullar uygunsa uygulayın.'},
 {finding:'Kredi üst sınırı satış fiyatına göre hesaplanıyor.',evidence:'BDDK 11364 tablosu, enerji kimlik belgesi ve bankanın kabul ettiği ekspertiz değeri.',action:'Doğru değer aralığını ve enerji sınıfını seçerek azami kredi ve peşinatı yeniden hesaplayın.'},
 {finding:'Yüksek kredi üst sınırı bankadan kesin onay gibi görülüyor.',evidence:'Bankanın yazılı teklifi, gelir belgesi, ödeme planı ve toplam maliyet.',action:'Kredi limiti ile kredi onayını ayırın; aylık taksit ve toplam maliyeti doğrulayın.'}
 ]},

 'konut-piyasasi-ekim-2026-satis-fiyat-kira':{
 question:'Ulusal konut verileri seçtiğiniz ilan hakkında ne söylüyor, ne söylemiyor?',
 deliverable:'TÜİK satış dönemi, TCMB fiyat ve kira endeksi, aynı tarihli emsaller ve kendi alım bütçenizden oluşan karar tablosu.',
 rows:[
 {finding:'Ulusal yıllık fiyat artışı tek dairenin beklenen getirisi gibi yorumlanıyor.',evidence:'TCMB Ekim 2026 KFE bülteni, il/bölge kapsamı ve ilan emsalleri.',action:'Endeksi genel eğilim için kullanın; ilanı benzer alan ve konumdaki konutlarla karşılaştırın.'},
 {finding:'Kira endeksi mevcut kiracı artış oranı sayılıyor.',evidence:'TCMB Yeni Kiracı Kira Endeksi tanımı, mevcut kira sözleşmesi ve TÜİK ilgili TÜFE bülteni.',action:'Yeni kiralama eğilimi ile sözleşme yenileme hesabını ayırın.'},
 {finding:'Brüt kira getirisi giderler düşülmeden karar ölçütü oluyor.',evidence:'Gerçek kira teklifi, aidat, boş kalma ve bakım giderleri.',action:'Net kira ve toplam alım maliyetini aynı dönem üzerinden hesaplayın.'}
 ]},

 [duplicateListingGuide.slug]:duplicateListingGuideWorkbook,
 [shortStayGuide.slug]:shortStayGuideWorkbook,
 [sharedTitleGuide.slug]:sharedTitleGuideWorkbook,
 [rentalExpenseGuide.slug]:rentalExpenseGuideWorkbook,
 [mortgagedHomeGuide.slug]:mortgagedHomeGuideWorkbook,
 [prepaidHomeGuide.slug]:prepaidHomeGuideWorkbook,
 [newTenantRentGuide.slug]:newTenantRentGuideWorkbook,
 [homeSaleTaxGuide.slug]:homeSaleTaxGuideWorkbook,
 [refinanceGuide.slug]:refinanceGuideWorkbook,
 [rentalMoveGuide.slug]:rentalMoveGuideWorkbook,
 [daskBudgetGuide.slug]:daskBudgetGuideWorkbook,
 [appraisalGapGuide.slug]:appraisalGapGuideWorkbook,
 [saleChainGuide.slug]:saleChainGuideWorkbook,
 [installmentGuide.slug]:installmentGuideWorkbook,
 [energyGuide.slug]:energyGuideWorkbook,
 [landZoningGuide.slug]:landZoningWorkbook,
 [managementPlanGuide.slug]:managementPlanWorkbook,
 [urbanSlug]:urbanGuideWorkbook,
 'kira-carpani-nedir':{question:'Düşük çarpanlı ilanın kirası gerçekten tahsil edilebilir mi?',deliverable:'İki ilan için aynı tarihli fiyat, sözleşme/emsal kira, yıllık tahsilat, belgeli gider ve net oran sütunları olan bir karşılaştırma dosyası.',rows:[
 {finding:'İlandaki kira beklentisi mevcut sözleşmeden yüksek.',evidence:'Mevcut kira sözleşmesi ve son ödeme kayıtları; aynı tarihte kontrol edilmiş benzer kiralık ilanlar.',action:'İlk yıl hesabını sözleşme kirasıyla kurun; beklenen yeni kirayı ayrı senaryo olarak tutun.'},
 {finding:'Brüt çarpan düşük, ancak büyük onarım kararı var.',evidence:'Yönetim kurul/genel kurul kararı, daireye düşen tutar ve tahsilat takvimi.',action:'Başlangıçta ödenecek tutarı alım bütçesine; dönem içinde ödenecek tutarı o yılın nakit hesabına bir kez yazın.'},
 {finding:'Tek bir boş ay eklenince tercih değişiyor.',evidence:'Net kira aracının aynı fiyat/giderle iki farklı doluluk sonucu.',action:'İki sonucu birlikte saklayın; doluluğa bağımlı sıralamayı kesin yatırım üstünlüğü diye yorumlamayın.'}]},
 'ev-pahali-mi':{question:'Fiyat farkı konut niteliğinden mi, karşılaştırma hatasından mı geliyor?',deliverable:'Her emsalin bağlantısı, kontrol tarihi, net/brüt alanı, bina/kat niteliği ve açıklanamayan farkı bulunan bir teklif notu.',rows:[
 {finding:'İki ilanın m² fiyatı farklı alan türleriyle hesaplanmış.',evidence:'Onaylı proje veya alan ölçümü; yoksa açıkça işaretlenmiş ilan beyanı.',action:'Paydaları eşitleyin; alanı doğrulanamayan ilanı fiyat sıralamasından çıkarın.'},
 {finding:'İl göstergesiyle fark büyük, yakın emsallerle fark küçük.',evidence:'TCMB serisinin dönemi/birimi ve aynı mikro konumdaki nitelikleri yakın ilan dosyası.',action:'İl göstergesini bağlam olarak bırakın; il ortalamasından otomatik indirim oranı türetmeyin.'},
 {finding:'Emsale yakın bedel toplam bütçeyi aşıyor.',evidence:'Kredi planı, alıcıya düşen masraflar ve ayrılmış nakit rezervi.',action:'Kişisel teklif üst sınırını ayrı yazın; ödeme gücünü piyasa değerinden ayırın.'}]},
 'net-kira-getirisi':{question:'Gelir hesabında aynı gideri iki kez düşüyor musunuz?',deliverable:'Her kalemin tutarını, ödeyen tarafını, ait olduğu dönemi ve hangi hesapta kullanıldığını gösteren yıllık nakit tablosu.',rows:[
 {finding:'Aidatın tamamı gider yazılmış; bir kısmını kiracı ödüyor.',evidence:'Yönetim gider dökümü, sözleşmedeki paylaşım ve fiilî ödemeler.',action:'Finansmansız net kira hesabında yalnız malike kalan kısmı kullanın.'},
 {finding:'Vergi sonrası kira girilmiş, ayrıca yıllık vergi düşülmüş.',evidence:'Brüt sözleşme kirası ve gelir yılına göre hesaplanan vergi bütçesi.',action:'Brüt kirayı girin, vergiyi tek ayrı TL kalemi olarak düşerek hesabı yeniden kurun.'},
 {finding:'Tek seferlik ilk tadilat hem alım hem bakımda.',evidence:'Fatura tarihi ve işin teslim kapsamı.',action:'Aynı faturayı bir yerde tutun; sonraki yılların farklı bakımını ayrıca planlayın.'}]},
 'reel-konut-getirisi':{question:'Gösterilen reel oran hangi sermayenin ve hangi dönemin sonucu?',deliverable:'Dönem başı konut değeri, dönem sonu değer, net kira, satış gideri ve aynı dönemin TÜFE değişiminin ayrı görüldüğü hesap fişi.',rows:[
 {finding:'Başlangıç alanına alım gideri de eklenmiş.',evidence:'Konut satış bedeli ile tapu, hizmet ve ilk tadilatın ayrı dökümü.',action:'Basit araçta yalnız dönem başı konut değerini kullanın. Ayrıntılı toplam yatırım performansı için alım giderini ayrı nakit akışı tablosunda izleyin.'},
 {finding:'Konut artışı yıllık, enflasyon farklı ayları kapsıyor.',evidence:'Alım/değerleme tarihleri ve kullanılan TÜFE endeksinin iki uç dönemi.',action:'Tarihleri eşitlemeden oranları kıyaslamayın; takvim yılıyla son 12 ayı karıştırmayın.'},
 {finding:'Satılmamış ev için gerçekleşmiş kâr yazıyor.',evidence:'Gerçek satış işlemi veya yalnız güncel değer varsayımı olduğuna dair not.',action:'Sonucu değer senaryosu olarak adlandırın; satış masrafı ve gerçekleşme belirsizliğini görünür tutun.'}]},
 'ev-mi-mevduat-mi':{question:'İki seçeneğin başlangıç parası, süresi ve netlik düzeyi eşit mi?',deliverable:'Her seçenek için başlangıç sermayesi, erişilebilir nakit tarihi, vergiler/giderler ve dönem sonu net tutar sütunları.',rows:[
 {finding:'Mevduatta yalnız ev bedeli kullanılmış, alım gideri dışarıda.',evidence:'Toplam başlangıç nakdi ve alım gideri dökümü.',action:'Alternatif getiriyi alım gideri dahil aynı başlangıç sermayesiyle hesaplayın.'},
 {finding:'45 günlük teklif yıllık sonuçla karşılaştırılıyor.',evidence:'Bankanın vade gün sayısı ve konut hesabının başlangıç/bitiş tarihleri.',action:'Yenileme faizini garanti varsaymayın; bilinen vade ile senaryo dönemini ayrı belirtin.'},
 {finding:'Oturum faydasına hem kira tasarrufu hem kira geliri eklenmiş.',evidence:'Konutun gerçekten kim tarafından kullanılacağı ve kendi kira gideriniz.',action:'Oturum ve kiraya verme seçeneklerini ayrı dosyalayın; tek konuttan aynı anda iki fayda yazmayın.'}]},
 'konut-kredisi-maliyeti':{question:'Bankanın ödeme planıyla araç sonucu neden farklı?',deliverable:'Aynı kredi tutarı/vade için aylık oran, taksit, toplam faiz, başlangıç ücretleri ve yıllık maliyet oranını ayrı gösteren teklif karşılaştırması.',rows:[
 {finding:'Yıllık oran aylık faiz alanına girilmiş.',evidence:'Teklif formundaki aylık akdi oran ve yıllık maliyet oranı etiketleri.',action:'Aylık yüzdeyi doğru alana girin; yıllık maliyeti 12’ye bölerek aynı oran kabul etmeyin.'},
 {finding:'İlk ödeme tarihi veya ara ödeme farklı.',evidence:'Tarihli banka ödeme planı ve varsa ödemesiz dönem/ara ödeme koşulu.',action:'Standart eşit aylık taksit hesabının bu planı birebir temsil etmediğini belirtin; tarihli planı esas alın.'},
 {finding:'Masraf toplamı iki teklifte farklı kapsamda.',evidence:'Sigorta, ekspertiz ve diğer ücretlerin dahil/hariç olduğu yazılı teklif.',action:'Aynı kapsama getirin; mevcut toplamda yer alan gideri tekrar eklemeyin.'}]},
 'tapu-kontrolu':{question:'Gösterilen ev ile devralınacak hak aynı mı?',deliverable:'İlan, tapu ve proje kimliklerini yan yana gösteren; her kaydın tarihi, yetkili kaynağı ve açık sorusu bulunan belge dosyası.',rows:[
 {finding:'Kapı numarası ile tapudaki bağımsız bölüm uyuşmuyor.',evidence:'Güncel tapu kaydı ve belediyedeki onaylı projenin kat/bölüm yerleşimi.',action:'Numarataj açıklaması veya kayıt düzeltme yolu doğrulanana kadar kimliği kesin kabul etmeyin.'},
 {finding:'Satış vekâletle yapılacak.',evidence:'Kimlik/temsil kontrolü ve yapılacak işlemi kapsayan vekâletin yetkili kanalda doğrulanması.',action:'Satıcının işlem yetkisini tapu müdürlüğü ve gerektiğinde hukukçuyla netleştirin.'},
 {finding:'İpotek kapatılacağı söyleniyor ama adımlar yazılı değil.',evidence:'Güncel kısıtlama bilgisi, ilgili alacaklı/kurumun kapama koşulu ve devir ödeme planı.',action:'Kayıt kaldırma ile ödeme sırasını birlikte doğrulayın; sözlü taahhüdü kaldırılmış kayıt saymayın.'}]},
 'iskan-kat-mulkiyeti':{question:'Gösterilen izin belgesi satın alınacak bölümü kapsıyor mu?',deliverable:'Tapu niteliği, kullanım izni kapsamı ve projeye fiilî uygunluğu üç ayrı sonuç olarak kaydeden kontrol formu.',rows:[
 {finding:'İzin var, fakat başka blok için düzenlenmiş.',evidence:'İzin belgesindeki ada/parsel, bina/blok ve bağımsız bölüm kapsamı.',action:'İlgili idarede satın alınacak bölümün kapsamını doğrulayın; sitenin başka bloğunun belgesini yeterli saymayın.'},
 {finding:'Tapu niteliği ile ilandaki mülkiyet beyanı farklı.',evidence:'Güncel tapu kaydı ve tamamlanmamış işlem için tapu müdürlüğünün açıklaması.',action:'Geçiş için gereken belge ve işlemleri öğrenin; süre/masrafı satıcı beyanından kesinleştirmeyin.'},
 {finding:'Fiilî daire projeden büyük veya farklı kullanılıyor.',evidence:'Onaylı proje, yerinde durum ve değişikliğe ait izin/kayıt.',action:'Teknik ve hukuki farkın nasıl giderileceğini inceletin; krediye uygunluk beyanını çözüm saymayın.'}]},
 'deprem-riski-kontrolu':{question:'Elinizdeki belge bölgesel tehlikeyi mi, binayı mı inceliyor?',deliverable:'Konum sorgusu ile binaya ait teknik dosyayı ayrı tutan; raporun kimliği, tarihi, yöntemi, yetkisi ve sonrasındaki değişiklikleri gösteren kayıt.',rows:[
 {finding:'AFAD haritası bina sağlamlık belgesi gibi sunuluyor.',evidence:'Harita sorgusunun parametresi ve bina incelemesine ait bağımsız raporun varlığı.',action:'Haritadan bina güvenlik puanı çıkarmayın; binaya özgü teknik incelemeyi ayrı isteyin.'},
 {finding:'Güçlendirme yapıldığı belirtiliyor.',evidence:'Yapıya ait onaylı proje, uygulama/izin belgeleri ve teknik rapor kapsamı.',action:'İç dekorasyon ile taşıyıcı sisteme ilişkin müdahaleyi ayırın; yetkin teknik değerlendirme alın.'},
 {finding:'Eski rapordan sonra kullanım veya yapı değişmiş.',evidence:'Rapor tarihi, sonradan yapılan müdahale kayıtları ve fiilî inceleme.',action:'Eski raporun bugünkü durumu temsil ettiğini varsaymayın; güncel kapsamı uzmanla doğrulayın.'}]},
 'aidat-borc-kontrolu':{question:'Borcu yok yazısı gelecekte tahsil edilecek kararı da kapsıyor mu?',deliverable:'Olağan aidat, mevcut borç ve karara bağlanmış gelecek tahsilatı; tarih ve ödeyen tarafıyla ayıran devir çizelgesi.',rows:[
 {finding:'Borç dökümünün tarihi devir gününden eski.',evidence:'Güncel hesap dökümü, aradaki tahakkuk ve ödeme kayıtları.',action:'Devir gününe kadar aradaki kalemleri mutabık hale getirin; eski yazıyla bugünkü borcu eşitlemeyin.'},
 {finding:'Cephe/çatı kararı var ama henüz borca yazılmamış.',evidence:'Kurul kararı, daire payı ve tahsilat takvimi.',action:'Nakit bütçesine ekleyin; hukuki sorumluluk ve taraf paylaşımını devir belgeleriyle ayrıca inceletin.'},
 {finding:'Aylık toplam gider içinde kiracının ödediği kalemler var.',evidence:'Yönetim bütçesi ve sözleşmedeki gider paylaşımı.',action:'Net kira hesabında malike kalan tutarı kullanın; ortak gider toplamını otomatik malik gideri saymayın.'}]},
 'kiracili-ev-almak':{question:'Satın aldıktan sonraki ilk yılın geliri ve teslimi neye dayanıyor?',deliverable:'Sözleşme kirası, ödeme kayıtları, depozito, yan gider, teslim koşulu ve açık hukuki soruları içeren kiracı dosyası.',rows:[
 {finding:'İlan kirası mevcut sözleşmeden yüksek.',evidence:'Mevcut sözleşme ve fiilî tahsilat; ilan emsali ayrı kayıtta.',action:'İlk yıl hesabını mevcut hak ve koşullarla kurun; piyasa kirasına geçişi olmuş kabul etmeyin.'},
 {finding:'Kiracının çıkacağı yalnız sözlü söyleniyor.',evidence:'Teslimle ilgili yazılı belge ve varsa tahliye belgesinin hukukçu incelemesi.',action:'Satışı kendiliğinden boş teslim saymayın; kendi taşınma planını belirsiz tarihe bağlamayın.'},
 {finding:'Depozito tutarı ve devri açıklanmamış.',evidence:'Sözleşme, depozito kaydı ve tarafların yazılı devir mutabakatı.',action:'Tutarı ve kimin sorumluluğunda kalacağını hukuki dosyada netleştirin; alım gelirine eklemeyin.'}]},
 'brut-net-metrekare':{question:'Metrekare farkı gerçekten daha fazla kullanım alanı mı?',deliverable:'Her ilanın fiyatı, alan türü, alan kaynağı ve aynı tanımla hesaplanan TL/m² sonucunu içeren emsal tablosu.',rows:[
 {finding:'Bir ilanda net, diğerinde brüt alan öne çıkarılmış.',evidence:'Her iki ilan için aynı tanımdaki alan; mümkünse proje ve ölçüm.',action:'Aynı payda olmadan sıralama yapmayın; eksik alanı standart bir katsayıyla uydurmayın.'},
 {finding:'Otopark/depo ortak alanı daireye ait alan gibi anlatılıyor.',evidence:'Tapudaki eklenti/hak bilgisi ve onaylı proje kapsamı.',action:'Alanı ve kullanım hakkını ayrı sütunlarda tutun; hak belgesini kullanılabilir oda alanına eklemeyin.'},
 {finding:'TCMB için yaklaşık net karşılık gösteriliyor.',evidence:'İlanın doğrulanmış brüt/net oranı, resmî göstergenin brüt birimi ve dönemi.',action:'Türetilen net karşılığın resmî net seri olmadığını yazın; oran bilinmiyorsa bu dönüşümü yapmayın.'}]},
 'ilan-fiyati-pazarlik':{question:'İndirimden sonra toplam nakit ihtiyacı gerçekten azalıyor mu?',deliverable:'Teklif bedeli, belgeli tadilat, alıcı gideri, finansman ve teslim koşulunu birlikte içeren yazılı teklif notu.',rows:[
 {finding:'Yüksek indirim var, benzer ilanın nihai fiyatı yine düşük.',evidence:'Aynı tarihli ve alan/nitelikleri eşitlenmiş emsallerin istenen bedelleri.',action:'İndirim yüzdesi yerine nihai bedeli ve toplam alım maliyetini kıyaslayın.'},
 {finding:'Tadilat gerekçesi tahmini rakama dayanıyor.',evidence:'Kalemli yazılı teklif, kapsam ve teslim süresi.',action:'Doğrulanmış gideri teklif gerekçesi yapın; belirsiz kısmı ayrı açık konu olarak bırakın.'},
 {finding:'Fiyat anlaşıldı ama kredi/teslim koşulu belirsiz.',evidence:'Finansman teklifi, yazılı teslim ve ödeme/iade maddeleri.',action:'Sadece fiyatı sonuç saymayın; bağlayıcı adım öncesinde koşulları ve riskleri inceletin.'}]},
 'emlak-alim-masraflari':{question:'Eve ayırdığınız nakit işlem gününe ve ilk kullanıma yetiyor mu?',deliverable:'Her başlangıç giderinin TL tutarı, KDV kapsamı, ödeme tarihi, kime ait olduğu ve dayanak belgesi bulunan alım bütçesi.',rows:[
 {finding:'Hizmet bedelinin KDV dahil olup olmadığı bilinmiyor.',evidence:'Aracılık sözleşmesindeki toplam hizmet bedeli ve taraf paylaşımı.',action:'Karşılaştırmayı aynı vergi kapsamına getirin; eşit paylaşımı her işlemde zorunlu varsaymayın.'},
 {finding:'Kredi anaparası gider toplamına yeniden eklenmiş.',evidence:'Satış bedeli, peşinat ve kredinin finansman dağılımı.',action:'Anaparayı ikinci kez masraf saymayın; faiz ve yan giderleri kendi ödeme döneminde izleyin.'},
 {finding:'Nakit rezervi gerçekleşmiş gider gibi getiriye düşülmüş.',evidence:'Ödenen faturalar ve elde tutulan kullanılmamış para ayrımı.',action:'İşlem için gereken nakit ile gerçekleşmiş maliyeti ayrı raporlayın.'}]},
 'konut-endeksi-okuma':{question:'Grafikteki değişim sizin konutunuza hangi ölçüde uygulanabilir?',deliverable:'Seri adı/kodu, kapsam, birim, sıklık, başlangıç/bitiş dönemi ve çekim tarihini içeren veri fişi.',rows:[
 {finding:'Endeks puanı TL/m² gibi okunuyor.',evidence:'Resmî seri metaverisindeki birim ve baz yılı.',action:'Endeksi yalnız aynı seri içindeki değişim için kullanın; mutlak fiyat için ayrı doğrulanmış birim fiyat serisi gerekir.'},
 {finding:'İki şehir aynı çok-il bölgesel seriyi paylaşıyor.',evidence:'TCMB coğrafi kapsamı ve kullanılan seri kodu.',action:'Aynı seriyi iki bağımsız il performansı gibi sıralamayın; bölgesel kapsamı görünür yazın.'},
 {finding:'Yeni çekim tarihi var, veri dönemi eski.',evidence:'Gözlemin ait olduğu ay/çeyrek ile sisteme alınma zamanı.',action:'Güncelliği gözlem döneminden değerlendirin; çekim saatini yeni dönem sanmayın.'}]}
};

import {valuableHomeGuide,valuableHomeEvidence} from './valuable-home-tax-2027';
import {rentExemptionGuide,rentExemptionEvidence} from './rent-exemption-january-2027';
import {valueDataGuide,valueDataEvidence} from './value-data-december-2026';
import {publicHousingRentGuide,publicHousingRentEvidence} from './public-housing-rent-2027';
import {ePermitGuide,ePermitEvidence} from './e-permit-december-2026';
import {regionalBudgetGuide,regionalBudgetEvidence} from './regional-budget-december-2026';
import {projectProgressGuide,projectProgressEvidence} from './project-progress-december-2026';
import {buyerInterestGuide,buyerInterestEvidence} from './buyer-interest-december-2026';
import {rentReceiptsGuide,rentReceiptsEvidence} from './rent-receipts-december-2026';
import {cashReserveGuide,cashReserveEvidence} from './cash-reserve-december-2026';
import {transferFeesGuide,transferFeesEvidence} from './transfer-fees-december-2026';
import {contractorCheckGuide,contractorCheckEvidence} from './contractor-check-december-2026';
import {downPaymentInsuranceGuide,downPaymentInsuranceEvidence} from './down-payment-insurance-december-2026';
import {saleWaitGuide,saleWaitEvidence} from './sale-wait-december-2026';
import {rentPriceGapGuide,rentPriceGapEvidence} from './rent-price-gap-december-2026';
import {renovationQuoteGuide,renovationQuoteEvidence} from './renovation-quotes-december-2026';
import {mortgageShareGuide,mortgageShareEvidence} from './mortgage-share-december-2026';
import {prepaidRentGuide,prepaidRentEvidence} from './prepaid-rent-december-2026';
import {constructionCostGuide,constructionCostEvidence} from './construction-cost-december-2026';
import {maintenanceReserveGuide,maintenanceReserveEvidence} from './home-maintenance-december-2026';
import {creditCapacityGuide,creditCapacityEvidence} from './credit-capacity-december-2026';
import {titleFeeYearendGuide,titleFeeYearendEvidence} from './title-fee-yearend-december-2026';
import {downPaymentCashGuide,downPaymentCashEvidence} from './down-payment-cash-december-2026';
import {mortgageWaitGuide,mortgageWaitEvidence} from './mortgage-wait-december-2026';
import {rentalIncomeGuide,rentalIncomeEvidence} from './social-rental-income-december-2026';
import {securePaymentGuide,securePaymentEvidence} from './secure-payment-december-2026';
import {rentBudgetGuide,rentBudgetEvidence} from './rent-budget-december-2026';
import {rentCpiGuide,rentCpiEvidence} from './rent-cpi-december-2026';
import {repoPauseGuide,repoPauseEvidence} from './repo-pause-november-2026';
import {buildingPermitsGuide,buildingPermitsEvidence} from './building-permits-november-2026';
import {housingExpectationsGuide,housingExpectationsEvidence} from './housing-expectations-november-2026';
import {socialRentalGuide,socialRentalEvidence} from './social-rental-november-2026';
import {propertyTaxGuide,propertyTaxEvidence} from './property-tax-november-2026';
import {newTenantRentGuide,newTenantRentGuideEvidence} from './new-tenant-rent-guide';
import {prepaidHomeGuide,prepaidHomeGuideEvidence} from './prepaid-home-guide';
import {mortgagedHomeGuide,mortgagedHomeGuideEvidence} from './mortgaged-home-guide';
import {rentalExpenseGuide,rentalExpenseGuideEvidence} from './rental-expense-guide';
import {sharedTitleGuide,sharedTitleGuideEvidence} from './shared-title-guide';
import {shortStayGuide,shortStayGuideEvidence} from './short-stay-guide';
import {duplicateListingGuide,duplicateListingGuideEvidence} from './duplicate-listing-guide';
import {homeSaleTaxGuide,homeSaleTaxGuideEvidence} from './home-sale-tax-guide';
import {refinanceGuide,refinanceGuideEvidence} from './refinance-guide';
import {rentalMoveGuide,rentalMoveGuideEvidence} from './rental-move-guide';
import {daskBudgetGuide,daskBudgetGuideEvidence} from './dask-budget-guide';
import {appraisalGapGuide,appraisalGapGuideEvidence} from './appraisal-gap-guide';
import {saleChainGuide,saleChainGuideEvidence} from './sale-chain-guide';
import {installmentGuide,installmentGuideEvidence} from './installment-guide';
import {energyGuide,energyGuideEvidence} from './energy-guide';
import {urbanGuideEvidence} from './urban-article';
import {urbanSlug,urbanSources} from './urban-sources';
import {landZoningGuide,landZoningEvidence} from './land-zoning-guide';
import {managementPlanGuide,managementPlanEvidence} from './management-plan-guide';
export type EditorialSource={label:string;url:string;scope:string};
export const editorialUpdatedAt='2026-10-16';

export const guideEvidence:Record<string,{takeaways:readonly string[];sources:readonly EditorialSource[]}>= {
 [valuableHomeGuide.slug]:valuableHomeEvidence,
 [rentExemptionGuide.slug]:rentExemptionEvidence,
 [valueDataGuide.slug]:valueDataEvidence,
 [publicHousingRentGuide.slug]:publicHousingRentEvidence,
 [ePermitGuide.slug]:ePermitEvidence,
 [regionalBudgetGuide.slug]:regionalBudgetEvidence,
 [projectProgressGuide.slug]:projectProgressEvidence,
 [buyerInterestGuide.slug]:buyerInterestEvidence,
 [rentReceiptsGuide.slug]:rentReceiptsEvidence,
 [cashReserveGuide.slug]:cashReserveEvidence,
 [transferFeesGuide.slug]:transferFeesEvidence,
 [contractorCheckGuide.slug]:contractorCheckEvidence,
 [downPaymentInsuranceGuide.slug]:downPaymentInsuranceEvidence,
 [saleWaitGuide.slug]:saleWaitEvidence,
 [rentPriceGapGuide.slug]:rentPriceGapEvidence,
 [renovationQuoteGuide.slug]:renovationQuoteEvidence,
 [mortgageShareGuide.slug]:mortgageShareEvidence,
 [prepaidRentGuide.slug]:prepaidRentEvidence,
 [constructionCostGuide.slug]:constructionCostEvidence,
 [maintenanceReserveGuide.slug]:maintenanceReserveEvidence,
 [creditCapacityGuide.slug]:creditCapacityEvidence,
 [titleFeeYearendGuide.slug]:titleFeeYearendEvidence,
 [downPaymentCashGuide.slug]:downPaymentCashEvidence,
 [mortgageWaitGuide.slug]:mortgageWaitEvidence,
 [rentalIncomeGuide.slug]:rentalIncomeEvidence,
 [securePaymentGuide.slug]:securePaymentEvidence,
 [rentBudgetGuide.slug]:rentBudgetEvidence,
 [rentCpiGuide.slug]:rentCpiEvidence,
 [repoPauseGuide.slug]:repoPauseEvidence,
 [buildingPermitsGuide.slug]:buildingPermitsEvidence,
 [housingExpectationsGuide.slug]:housingExpectationsEvidence,
 [socialRentalGuide.slug]:socialRentalEvidence,
 [propertyTaxGuide.slug]:propertyTaxEvidence,
 "konut-kredisi-faiz-karsilastirmasi-kasim-2026-sigorta-maliyeti":{
 takeaways:[
  "2 milyon TL, 120 ay örneğinde aylık %3,10 ve %3,45 arasındaki taksit farkı yaklaşık 6.567 TL'dir; işlem giderleri hariçtir.",
  "Hayat sigortalı ve sigortasız kampanyaların toplam maliyeti yalnız aylık faizle karşılaştırılamaz.",
  "BDDK'nın kredi-değer üst sınırı ile bankanın faiz teklifi ve kredi onayı farklı kararlardır."
 ],
 sources:[
  {label:"Türkiye İş Bankası · Konut Kredisi Ürün Sayfası (25 Kasım 2026 erişimi)",url:"https://www.isbank.com.tr/konut-kredisi",scope:"Hayat sigortalı aylık %3,10 ve hayat sigortasız aylık %3,45 örnek kampanya oranları; müşteri bazında değişebilir."},
  {label:"Türkiye İş Bankası · Ev Kredisi (25 Kasım 2026 erişimi)",url:"https://www.isbank.com.tr/ev-kredisi",scope:"Bankanın müşteri bazında değişebilen faiz ve kredi koşulları."},
  {label:"BDDK · 11604 sayılı Kurul Kararı",url:"https://www.bddk.org.tr/Mevzuat/DokumanGetir/1352",scope:"Mevcut konut sayısına göre kredi-değer oranı sınırlaması; faiz belirleme kararı değildir."},
  {label:"Ticaret Bakanlığı · Konut finansmanı sözleşmeleri hakkında bilgilendirme",url:"https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",scope:"Sözleşme öncesi bilgi ve ödeme planı kontrolü."}
 ]},

 "konut-kredisi-yeni-duzenleme-2026-ikinci-ev":{
 takeaways:[
  "19 Kasım 2026 tarihli 11604 sayılı kararla yüzde 75 kredi-değer oranı indirimi en az iki mevcut konutu bulunanlara uygulanıyor.",
  "İkinci konutta normal kredi-değer oranları uygulanabilse de enerji sınıfı, ekspertiz ve banka onayı belirleyici.",
  "Yüzde 50 veya altı hisseli tapu ve 6306 sayılı Kanun kapsamındaki riskli yapılar için sınırlı istisnalar var."
 ],
 sources:[
  {label:"BDDK 11604 sayılı Kurul Kararı, 19 Kasım 2026",url:"https://www.bddk.org.tr/Mevzuat/DokumanGetir/1352",scope:"Mevcut konut sayısı, yüzde 75 indirim, hisseli tapu ve riskli yapı istisnaları."},
  {label:"BDDK 11364 sayılı Kurul Kararı, 29 Ocak 2026",url:"https://www.bddk.org.tr/Mevzuat/EkGetir/1210?ekId=307",scope:"Enerji sınıfı ve ekspertiz değeri bazında kredi-değer oranları."},
  {label:"TCMB Para Politikası Kurulu Toplantı Özeti 2026-47",url:"https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-47",scope:"16 Ekim 2026 haftasına ait geçmiş dönem konut kredisi faiz göstergesi; güncel banka teklifi değildir."}
 ]},

  "konut-piyasasi-ekim-2026-satis-fiyat-kira": {
    takeaways: [
      "Ekim 2026'da 131.072 konut satıldı; ilk ve ikinci el satış adetleri farklı oranlarda azaldı.",
      "TCMB KFE yıllık nominal %21,1 artarken reel %6,6 geriledi; endeks tek dairenin fiyatı değildir.",
      "Yeni kiracı kira endeksi sözleşme yenileme oranı değildir; yatırımda net kira ve maliyetleri ayrı hesaplayın."
    ],
    sources: [
      {label:"TÜİK · Konut ve İş Yeri Satış İstatistikleri, Ekim 2026 (17 Kasım 2026)",url:"https://veriportali.tuik.gov.tr/tr/press/58348",scope:"İlk el, ikinci el, ipotekli ve diğer satış adetleri ile yıllık değişimler."},
      {label:"TCMB · Konut Fiyat Endeksi, Ekim 2026 (17 Kasım 2026)",url:"https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB%20TR/Main%20Page%20Site%20Area/Veriler/Konut%20Fiyat%20Endeksi",scope:"Ulusal ve bölgesel nominal/reel fiyat endeksi ile yeni kiracı kira endeksi; tek konut fiyatı veya yasal kira artış oranı değildir."},
      {label:"TCMB · KFE veri ve metaveri",url:"https://www.tcmb.gov.tr/wps/wcm/connect/tr/tcmb%20tr/main%20menu/istatistikler/reel%20sektor%20istatistikleri/konut%20fiyat%20endeksi/",scope:"Endeks yönteminin ve serilerin kapsamının doğrulanması."}
    ]
  },

 [duplicateListingGuide.slug]:duplicateListingGuideEvidence,
 [shortStayGuide.slug]:shortStayGuideEvidence,
 [sharedTitleGuide.slug]:sharedTitleGuideEvidence,
 [rentalExpenseGuide.slug]:rentalExpenseGuideEvidence,
 [mortgagedHomeGuide.slug]:mortgagedHomeGuideEvidence,
 [prepaidHomeGuide.slug]:prepaidHomeGuideEvidence,
 [newTenantRentGuide.slug]:newTenantRentGuideEvidence,
 [homeSaleTaxGuide.slug]:homeSaleTaxGuideEvidence,
 [refinanceGuide.slug]:refinanceGuideEvidence,
 [rentalMoveGuide.slug]:rentalMoveGuideEvidence,
 [daskBudgetGuide.slug]:daskBudgetGuideEvidence,
 [appraisalGapGuide.slug]:appraisalGapGuideEvidence,
 [saleChainGuide.slug]:saleChainGuideEvidence,
 [installmentGuide.slug]:installmentGuideEvidence,
 [energyGuide.slug]:energyGuideEvidence,
 [landZoningGuide.slug]:landZoningEvidence,
 [managementPlanGuide.slug]:managementPlanEvidence,
 [urbanSlug]:urbanGuideEvidence,
  "kira-carpani-nedir": {
    "takeaways": [
      "5 milyon TL ve 30 bin TL aylık kira: brüt çarpan 13,89 yıl; gider eklenince aynı evin net sonucu farklıdır.",
      "Çarpanı aynı tarihli, aynı kira tanımlı benzer konutları elemek için kullanın."
    ],
    "sources": [
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ]
  },
  "ev-pahali-mi": {
    "takeaways": [
      "İl göstergesinden fark ile emsal farkı ve sizin bütçe sınırınız üç ayrı sonuçtur.",
      "Alan türünü eşitlemeden ve belge farkını görmeden teklif üretmeyin."
    ],
    "sources": [
      {
        "label": "TCMB · KFE metaverisi",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES",
        "scope": "Endeksin kapsamı ve yöntemi; tek taşınmazın satış veya ekspertiz bedeli değildir."
      },
      {
        "label": "TKGM · Parsel Sorgu açıklaması",
        "url": "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama",
        "scope": "Taşınmazın konumunu kontrol etmek için; güncel malik, yetki ve kısıtlamaların tamamına ilişkin tapu incelemesinin yerine geçmez."
      }
    ]
  },
  "net-kira-getirisi": {
    "takeaways": [
      "Net kira hesabında brüt sözleşme kirası, tahsil edilecek ay, malik gideri ve yıllık TL vergi ayrı girilir.",
      "Bir ay daha boşluk, örnekte yıllık net nakdi yaklaşık %10,91 azaltır."
    ],
    "sources": [
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ]
  },
  "reel-konut-getirisi": {
    "takeaways": [
      "Reel oran, nominal oran eksi enflasyon değildir; büyüme katsayıları bölünür.",
      "Basit hesap net kirayı dönem sonunda alır; aylık nakit akışı veya kredi performansı ölçmez."
    ],
    "sources": [
      {
        "label": "TÜİK · Veri Portalı / TÜFE",
        "url": "https://veriportali.tuik.gov.tr/",
        "scope": "TÜFE endeksi, yıllık değişim ve on iki aylık ortalamalara göre değişim farklı göstergelerdir; dönem ve sütun adı kontrol edilmelidir."
      },
      {
        "label": "TÜİK · Finansal yatırım araçları metaverisi",
        "url": "https://veriportali.tuik.gov.tr/tr/press/54170/metadata",
        "scope": "Geçmiş dönem brüt mevduat, BIST 100, külçe altın, dolar, euro ve DİBS için nominal/reel gösterge kapsamı; kişisel net portföy getirisi değildir."
      }
    ]
  },
  "ev-mi-mevduat-mi": {
    "takeaways": [
      "Konut masrafları dahil başlangıç sermayesi ve karşılaştırılan tarihler eşit olmalı.",
      "45 günlük mevduat sonucunu aynı oranla bir yıllık yenileme garantisi gibi okumayın."
    ],
    "sources": [
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      },
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      },
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ]
  },
  "konut-kredisi-maliyeti": {
    "takeaways": [
      "Aylık oran, bileşik yıllık karşılık ve bankanın yıllık maliyet oranı aynı şey değildir.",
      "Ödeme planının ilk ay faiz/anapara ayrımını yeniden hesaplayın."
    ],
    "sources": [
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      }
    ]
  },
  "tapu-kontrolu": {
    "takeaways": [
      "Kapı numarası, tapu bağımsız bölümü ve proje konumu aynı taşınmazı göstermeli.",
      "Parsel haritası güncel malik/yetki/kısıtlama kontrolünün tamamı değildir."
    ],
    "sources": [
      {
        "label": "TKGM · Parsel Sorgu açıklaması",
        "url": "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama",
        "scope": "Taşınmazın konumunu kontrol etmek için; güncel malik, yetki ve kısıtlamaların tamamına ilişkin tapu incelemesinin yerine geçmez."
      },
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      }
    ]
  },
  "iskan-kat-mulkiyeti": {
    "takeaways": [
      "İzin belgesinin hangi blok ve bölümü kapsadığını kontrol edin.",
      "Krediye uygunluk ifadesi proje ve tapu uyumsuzluğunu kendiliğinden gidermez."
    ],
    "sources": [
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      }
    ]
  },
  "deprem-riski-kontrolu": {
    "takeaways": [
      "AFAD tehlike bilgisi bina dayanıklılık raporu değildir.",
      "Teknik raporun doğru binaya, doğru tarihe ve açık inceleme yöntemine sahip olduğunu araştırın."
    ],
    "sources": [
      {
        "label": "AFAD · Tehlike ve risk ayrımı",
        "url": "https://amasya.afad.gov.tr/yeni-deprem-tehlike-haritasi-yayimlandi",
        "scope": "Deprem tehlike haritasının kapsamı; bir binanın dayanıklılık veya performans raporu değildir."
      }
    ]
  },
  "aidat-borc-kontrolu": {
    "takeaways": [
      "Aylık aidattan başka karara bağlanmış büyük onarımları sorun.",
      "Yazılı borç dökümünün tarihini ve kapsadığı kalemleri kontrol edin."
    ],
    "sources": [
      {
        "label": "634 sayılı Kat Mülkiyeti Kanunu",
        "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.634.pdf",
        "scope": "Yönetim planı, ortak gider ve bağımsız bölüm düzeni; borcun kime ait olduğu somut belge ve devir koşullarıyla incelenir."
      }
    ]
  },
  "kiracili-ev-almak": {
    "takeaways": [
      "Gelir hesabında ilk önce mevcut sözleşme kirası ve ödeme kaydı kullanılır.",
      "Piyasa kirası ve “kiracı çıkacak” ifadesi gerçekleşmiş gelir/teslim değildir."
    ],
    "sources": [
      {
        "label": "6098 sayılı Türk Borçlar Kanunu",
        "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf",
        "scope": "m.310 el değiştirme, m.344 kira bedeli; belirli dosyanın tahliye sonucu veya uygulanacak kira bedeli hesaplanmaz."
      }
    ]
  },
  "brut-net-metrekare": {
    "takeaways": [
      "Alan kaynağını da emsal tablosuna ekleyin; yalnız ilan rakamına dayanmayın.",
      "İlanın brüt/net katsayısıyla türetilen gösterge resmî net fiyat serisi değildir."
    ],
    "sources": [
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      },
      {
        "label": "TCMB · KFE metaverisi",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES",
        "scope": "Endeksin kapsamı ve yöntemi; tek taşınmazın satış veya ekspertiz bedeli değildir."
      }
    ]
  },
  "ilan-fiyati-pazarlik": {
    "takeaways": [
      "Büyük indirim, benzer konuta göre düşük nihai fiyat anlamına gelmez.",
      "Teklifinizi toplam gider, doğrulanmış nitelik farkı ve teslim şartına bağlayın."
    ],
    "sources": [
      {
        "label": "TKGM · Parsel Sorgu açıklaması",
        "url": "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama",
        "scope": "Taşınmazın konumunu kontrol etmek için; güncel malik, yetki ve kısıtlamaların tamamına ilişkin tapu incelemesinin yerine geçmez."
      },
      {
        "label": "Ticaret Bakanlığı · Taşınmaz ticareti ve hizmet bedeli",
        "url": "https://afyon.ticaret.gov.tr/basvurular/tasinmaz-ticareti-yetki-belgesi-verilmesi",
        "scope": "Alım satıma aracılıkta toplam hizmet bedeli tavanı; taraf paylaşımı ile KDV ayrıca kontrol edilir."
      }
    ]
  },
  "emlak-alim-masraflari": {
    "takeaways": [
      "Alım gideri, yıllık gider ve henüz harcanmamış rezerv farklı tutarlardır.",
      "Kredi anaparasını ev bedeline ikinci kez masraf olarak eklemeyin."
    ],
    "sources": [
      {
        "label": "GİB · Tapu işleminde gerçek bedel broşürü",
        "url": "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fonceki-dokumanlar%2Fduyurular%2Ftapu%2Ftapubrosur1.pdf",
        "scope": "Satış işlemi harcının matrah ve taraf ayrımı. Arşiv broşürüdür; güncel işlem tahakkuku ve yürürlükteki tarife ayrıca doğrulanmalıdır."
      },
      {
        "label": "Ticaret Bakanlığı · Taşınmaz ticareti ve hizmet bedeli",
        "url": "https://afyon.ticaret.gov.tr/basvurular/tasinmaz-ticareti-yetki-belgesi-verilmesi",
        "scope": "Alım satıma aracılıkta toplam hizmet bedeli tavanı; taraf paylaşımı ile KDV ayrıca kontrol edilir."
      },
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      }
    ]
  },
  "konut-endeksi-okuma": {
    "takeaways": [
      "Endeks puanı ile TL/m² farklı birimdir; birbirinin yerine kullanılmaz.",
      "Dönem, yayımlanma tarihi ve veri çekim zamanı farklı tarihler olabilir."
    ],
    "sources": [
      {
        "label": "TCMB · KFE metaverisi",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES",
        "scope": "Endeksin kapsamı ve yöntemi; tek taşınmazın satış veya ekspertiz bedeli değildir."
      },
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      }
    ]
  }
};

export const toolEvidence:Record<string,{intro:string;exampleTitle:string;exampleSteps:string[];result:string;checks:string[];sources:EditorialSource[];faqs?:{q:string;a:string}[]}>= {
  "kira-carpani": {
    "intro": "Bu araç sabit kirayla brüt karşılaştırma ve ayrıca seçtiğiniz artışla brüt kira projeksiyonu yapar. Hiçbiri vergi, bakım, boşluk veya gelecekteki satış bedelini içermez.",
    "exampleTitle": "Örnek: ilk yıl ile artışlı ikinci yılı ayırın",
    "exampleSteps": [
      "5.000.000 TL fiyat ÷ 30.000 TL aylık kira = 166,67 ay, yani 13,89 yıl sabit kira çarpanı.",
      "İlk yıl brüt kira 360.000 TL; fiyat üzerinden brüt getiri %7,20.",
      "Yalnız varsayım olarak %25 artış seçilirse ikinci yıl aylık kira 37.500 TL ve iki yıl toplam brüt kira 810.000 TL olur."
    ],
    "result": "Artışlı projeksiyon, kira sözleşmenizin yasal artış sınırı veya gelecekteki gelir garantisi değildir. Net sonuç için aynı konutun alım giderlerini ve yıllık kesintilerini net kira hesabında kullanın.",
    "checks": [
      "Aynı tarih ve benzer nitelikte kira emsali kullanın.",
      "Mevcut kiracının sözleşme kirasını gelecekte umduğunuz kira ile değiştirmeyin.",
      "İkinci hesapta artış oranını sıfıra indirerek sonucun ne kadar değiştiğine bakın."
    ],
    "sources": [
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ],
    "faqs": [
      {
        "q": "Brüt çarpan neden gerçek geri dönüş yılı değil?",
        "a": "Fiyatı bugünkü yıllık kiraya böler; kira ve konut değerinin gelecekteki değişimini, giderleri ve zaman değerini içermez."
      },
      {
        "q": "Kira sıfırsa ne olur?",
        "a": "Yıllık gelir sıfırdır; bir geri dönüş yılı hesaplanamaz. Sonsuz veya sıfır yıl sonucu yatırım bilgisi olmaz."
      }
    ]
  },
  "net-kira": {
    "intro": "Tahsil edilebilir brüt kiradan malike kalan yıllık gider ve kendi hesapladığınız vergi düşülür. Net getiri, satış bedeli ile alım giderleri toplamına bölünür.",
    "exampleTitle": "Örnek: boşluk ve gider sonucu değiştirir",
    "exampleSteps": [
      "5.000.000 TL fiyat + 300.000 TL alım gideri = 5.300.000 TL başlangıç yatırımı.",
      "30.000 TL × (12 − 1 boş ay) = 330.000 TL tahsilat.",
      "330.000 − 35.000 TL yıllık gider − 20.000 TL örnek vergi = 275.000 TL net kira; net oran %5,19."
    ],
    "result": "Bir ay daha boş kalırsa yıllık net 245.000 TL, getiri %4,62 olur. Vergi örneği kişisel vergi hesabı değildir.",
    "checks": [
      "Kiracının ödediği olağan aidatı malik giderine tekrar eklemeyin.",
      "İlk tadilat aynı anda alım gideri ve yıllık bakım olmasın.",
      "GİB rehberinde gelir yılını kontrol edip yıllık vergi tutarını girin."
    ],
    "sources": [
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ],
    "faqs": [
      {
        "q": "Net kira negatif çıkarsa hata mı var?",
        "a": "Tahsilat yıllık gider ve vergiyi karşılamıyorsa negatif nakit mümkündür. Böyle bir sonuç için basit geri dönüş yılı yoktur."
      },
      {
        "q": "Kredi taksiti yıllık gider mi?",
        "a": "Bu araç finansmansız kira verimini ölçer. Kredi anapara ve faiz akışını ayrıca inceleyin; taksidin tamamını işletme gideri saymak farklı bir ölçüm üretir."
      }
    ]
  },
  "metrekare": {
    "intro": "Sonuç fiyatı seçtiğiniz alana böler. Araç alanı ölçmez ve proje uygunluğunu doğrulamaz; girdinin net mi brüt mü olduğunu sizin eşleştirmeniz gerekir.",
    "exampleTitle": "Örnek: aynı fiyat, iki farklı alan tanımı",
    "exampleSteps": [
      "5.000.000 TL ÷ 100 m² net = 50.000 TL/net m².",
      "Aynı evde 130 m² brüt kullanılırsa yaklaşık 38.462 TL/brüt m².",
      "İkinci ilanın 90 m² net ve 4.800.000 TL olması yaklaşık 53.333 TL/net m² anlamına gelir."
    ],
    "result": "İkinci evin toplam bedeli daha düşük olsa da net m² fiyatı ilk evden yaklaşık %6,67 yüksektir. Bu fark tek başına değerleme veya pahalılık kararı değildir.",
    "checks": [
      "Alan türünü her ilanda aynı tutun.",
      "Alan kaynağını ilan beyanı/proje/ölçüm olarak kaydedin.",
      "Kat, bina niteliği, konum ve eklenti farklarını ayrıca kontrol edin."
    ],
    "sources": [
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      }
    ],
    "faqs": [
      {
        "q": "Tapuda m² görünmesi ölçümü tamamlar mı?",
        "a": "Kayıttaki alanın hangi kapsamı ifade ettiğini kontrol edin; bağımsız bölüm sınırları ve fiilî kullanım için onaylı proje/ölçüm gerekebilir."
      },
      {
        "q": "Alım giderleri sonuca dahil mi?",
        "a": "Araç yalnız girdiğiniz fiyatı böler. Toplam yatırım/m² ölçmek isterseniz toplam alım tutarını kullanın ve bunu ilan birim fiyatından ayrı adlandırın."
      }
    ]
  },
  "reel-getiri": {
    "intro": "Basit dönem sonu hesabı, dönem başı konut değerini fiyat değişimiyle büyütür; girilen net kirayı ekler ve satış giderini düşer. Sonucu aynı dönem enflasyonuyla düzeltir. Alım masrafları ve kredi bu basit modelde yoktur.",
    "exampleTitle": "Örnek: TL kârı varken satın alma gücü azalabilir",
    "exampleSteps": [
      "5.000.000 TL konut değeri × 1,20 fiyat katsayısı = 6.000.000 TL.",
      "250.000 TL dönem net kirası eklenip 150.000 TL satış gideri düşülür: toplam 6.100.000 TL; nominal getiri %22.",
      "Aynı dönemde %30 enflasyonla 6.100.000 ÷ 1,30 = yaklaşık 4.692.308 TL başlangıç alım gücü; reel getiri −%6,15."
    ],
    "result": "Örnek fiyat artışı ve enflasyon varsayımdır. Hesap kirayı dönem sonunda elde edilmiş kabul eder; aylık tahsilatların yeniden yatırımını ve finansman nakit akışını ölçmez.",
    "checks": [
      "Fiyat değişimi, kira ve enflasyon aynı döneme ait olmalı.",
      "Konut değeri alanına kredi tutarını veya masraflı toplam yatırımı yazmayın.",
      "Satış yapılmadıysa sonucu gerçekleşmiş kâr olarak sunmayın."
    ],
    "sources": [
      {
        "label": "TÜİK · Veri Portalı / TÜFE",
        "url": "https://veriportali.tuik.gov.tr/",
        "scope": "TÜFE endeksi, yıllık değişim ve on iki aylık ortalamalara göre değişim farklı göstergelerdir; dönem ve sütun adı kontrol edilmelidir."
      },
      {
        "label": "TÜİK · Finansal yatırım araçları metaverisi",
        "url": "https://veriportali.tuik.gov.tr/tr/press/54170/metadata",
        "scope": "Geçmiş dönem brüt mevduat, BIST 100, külçe altın, dolar, euro ve DİBS için nominal/reel gösterge kapsamı; kişisel net portföy getirisi değildir."
      }
    ],
    "faqs": [
      {
        "q": "Nominal getiriden enflasyon çıkarılır mı?",
        "a": "Hayır. Reel oran (1 + nominal oran) / (1 + enflasyon) − 1 formülüyle bulunur; oranlar ondalık biçimde kullanılmalıdır."
      },
      {
        "q": "Alım masraflarını konut değerine ekleyebilir miyim?",
        "a": "Bu basit formülde girilen başlangıç tutarının tamamı fiyat değişimiyle büyütülür. Masrafları eklemek onları da değerlenmiş gibi gösterir; ayrıntılı yatırım için ayrı nakit akışı gerekir."
      }
    ]
  },
  "alim-maliyeti": {
    "intro": "Belgelenmiş başlangıç giderlerini satış bedeline ekler. Yıllık bakım, gelecekteki kredi faizi ve henüz harcanmamış nakit rezervi ayrı takip edilir.",
    "exampleTitle": "Örnek: ilan bedeli ile nakit ihtiyacı farkı",
    "exampleSteps": [
      "Satış bedeli 5.000.000 TL; örnek tapu/işlem gideri 105.000 TL, hizmet 120.000 TL, tadilat 150.000 TL, finansman başlangıç gideri 25.000 TL ve diğer 20.000 TL.",
      "Ek giderler toplamı 420.000 TL; alım maliyeti 5.420.000 TL; satış fiyatına oranla ek maliyet %8,40.",
      "Ayrıca 150.000 TL rezerv ayırırsanız gerekli nakit 5.570.000 TL olur; rezerv harcanmadıkça gerçekleşmiş maliyet değildir."
    ],
    "result": "Örnek giderler güncel yasal tarife değildir. İşlem için resmî tahakkuk ve yazılı tekliflerinizi girin.",
    "checks": [
      "Kredi anaparasını masraf olarak ikinci kez eklemeyin.",
      "KDV dahil hizmet tutarı girip KDV’yi diğer giderde yeniden saymayın.",
      "Finansman alanında gelecekteki tüm faiz yerine başlangıç gideri kapsamını koruyun."
    ],
    "sources": [
      {
        "label": "GİB · Tapu işleminde gerçek bedel broşürü",
        "url": "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fonceki-dokumanlar%2Fduyurular%2Ftapu%2Ftapubrosur1.pdf",
        "scope": "Satış işlemi harcının matrah ve taraf ayrımı. Arşiv broşürüdür; güncel işlem tahakkuku ve yürürlükteki tarife ayrıca doğrulanmalıdır."
      },
      {
        "label": "Ticaret Bakanlığı · Taşınmaz ticareti ve hizmet bedeli",
        "url": "https://afyon.ticaret.gov.tr/basvurular/tasinmaz-ticareti-yetki-belgesi-verilmesi",
        "scope": "Alım satıma aracılıkta toplam hizmet bedeli tavanı; taraf paylaşımı ile KDV ayrıca kontrol edilir."
      },
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      }
    ],
    "faqs": [
      {
        "q": "Her masraf için yüzde kullanmalı mıyım?",
        "a": "Hayır. Bu araç TL tutarlarını toplar; işlem tahakkuku ve yazılı sözleşme/teklif tutarı daha açıklayıcıdır."
      },
      {
        "q": "Tadilatı yıllık kira giderine de yazmalı mıyım?",
        "a": "Aynı faturayı iki kez yazmayın. Başlangıç tadilatı alım maliyetinde; sonraki dönemin ayrı bakımı yıllık kira giderinde izlenebilir."
      }
    ]
  },
  "tapu-harci": {
    "intro": "Harca esas tutar, gerçek devir bedelinden ve emlak vergisi değerinden düşük olanı kullanamaz; hesapta bu iki tutardan yüksek olanı girin. 2026 normal satış varsayımında alıcı ve satıcı için ayrı ayrı binde 20 (%2) tapu harcı uygulanır. Döner sermaye ayrı bir hizmet bedelidir; TKGM’nin 2026 tarifesi ve işlem koşulları ayrıca kontrol edilmelidir.",
    "exampleTitle": "Örnek: taraf payı ile toplamı ayırın",
    "exampleSteps": [
      "5.000.000 TL beyan bedeli ve araçta kullanılan %2 taraf oranıyla alıcı harcı 100.000 TL, satıcı harcı 100.000 TL olur.",
      "Döner sermaye alanına yalnız aritmetik örnek olarak 5.000 TL girilirse araç alıcı toplamını 105.000 TL gösterir.",
      "İşlem toplamı iki tarafın harcı ve girilen döner sermayeyle 205.000 TL olur."
    ],
    "result": "5.000 TL yalnızca örnek girdidir, 2026 TKGM tarifesi değildir. Harca esas bedeli gerçek satış bedeli ile emlak vergisi değerini karşılaştırarak belirleyin; daha yüksek olan tutarı kullanın. Araç döner sermayeyi alıcı toplamına ekler, ancak işlem talep eden kişi ve özel durumlar tahsilatı değiştirebilir. Randevu öncesi TKGM/tapu müdürlüğü tahakkukunu kontrol edin.",
    "checks": [
      "Harca esas tutarın gerçek devir bedelinden ve emlak vergisi değerinden düşük kalmadığını doğrulayın.",
      "2026 normal satış oranını taraf başına binde 20 (%2), toplamda binde 40 (%4) olarak okuyun; işlem türüne özgü istisna ve uygulamaları ayrıca kontrol edin.",
      "Döner sermaye tutarını 2026 TKGM tarifesi ve işlem talebi üzerinden teyit edin; tarafların kendi aralarındaki paylaşımı resmî tahakkukla karıştırmayın.",
      "Gerçeğe aykırı düşük bedel beyanının eksik harç ve vergi ziyaı cezası doğurabileceğini GİB kaynağından kontrol edin."
    ],
    "faqs": [
      {
        "q": "2026’da tapu harcı oranı kaçtır?",
        "a": "Normal satış işleminde Harçlar Kanunu’na bağlı (4) sayılı tarifenin 20/a bendi uyarınca alıcıdan binde 20 (%2), satıcıdan binde 20 (%2) alınır. Hesapta taraf başına tutar ve iki tarafın toplamı ayrı gösterilir."
      },
      {
        "q": "Harca esas bedeli nasıl seçmeliyim?",
        "a": "GİB açıklamasına göre gerçek devir bedelini beyan edin; bu bedel taşınmazın emlak vergisi değerinden düşükse harç emlak vergisi değeri üzerinden hesaplanır. Araçta bu nedenle iki tutardan yüksek olanı girin."
      },
      {
        "q": "Döner sermaye bedeli sabit midir ve kim öder?",
        "a": "Sabit bir yüzde değildir. TKGM’nin 2026 tarife cetveli işlem türü ve tarifedeki koşullara göre uygulanır. İşlem talep eden taraf ve özel hükümler tahsilatı etkileyebilir; randevu öncesi tapu müdürlüğünün tahakkukunu esas alın."
      }
    ],
    "sources": [
      {
        "label": "GİB · Gayrimenkul alım-satımında tapu harcı",
        "url": "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Finfografikler%2Fpdfs%2Ftapuharci.pdf",
        "scope": "Gerçek devir bedeli, emlak vergisi değerinin taban olması ve alıcı/satıcıdan ayrı ayrı binde 20 harç alınması."
      },
      {
        "label": "TKGM · 2026 yılı döner sermaye ücret tarifesi",
        "url": "https://tkgm.gov.tr/doner-sermaye-isletme-mudurlugu/duyurular/doner-sermaye-isletme-mudurlugu-2026-yili-doner-sermaye-ucretlerine-iliskin-tarife-cetveli",
        "scope": "1 Ocak 2026’dan itibaren yürürlükteki döner sermaye tarife cetveli; işlem bedeli işlem türü ve tarifeye göre belirlenir."
      },
      {
        "label": "492 sayılı Harçlar Kanunu · (4) sayılı tarife",
        "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.492.pdf",
        "scope": "Tapu işlemleri için özellikle 20/a; hesap örneği işlem gününün resmî tahakkuku değildir."
      }
    ]
  },
  "emlak-komisyonu": {
    "intro": "Toplam aracılık tavanı ile taraflardan birinin ödeyeceği tutarı ayırın. Eşit paylaşım bir hesap varsayımıdır; yazılı sözleşmede farklı paylaşım olabilir.",
    "exampleTitle": "Örnek: eşit paylaşım ve örnek KDV",
    "exampleSteps": [
      "5.000.000 TL satışta KDV hariç toplam %4 = 200.000 TL toplam tavan.",
      "Eşit paylaşımda bir taraf 100.000 TL; yalnız hesap örneği olarak %20 KDV seçilirse bu tarafa 20.000 TL KDV eklenir.",
      "Bir taraf için KDV dahil 120.000 TL; aynı paylaşımda iki taraf toplamı 240.000 TL olur."
    ],
    "result": "Tavan her işlemde mutlaka alınacak ücret değildir. KDV oranını ve hizmet bedelinin paylaşımını sözleşme/fatura için ayrıca doğrulayın; %2’yi her taraf için değişmez yasal tavan saymayın.",
    "checks": [
      "Yetkilendirme/aracılık sözleşmesindeki hizmeti okuyun.",
      "Hizmet fiyatının KDV dahil mi hariç mi olduğunu teyit edin.",
      "Alım maliyetine yalnız sizin ödediğiniz payı ekleyin."
    ],
    "sources": [
      {
        "label": "Ticaret Bakanlığı · Taşınmaz ticareti ve hizmet bedeli",
        "url": "https://afyon.ticaret.gov.tr/basvurular/tasinmaz-ticareti-yetki-belgesi-verilmesi",
        "scope": "Alım satıma aracılıkta toplam hizmet bedeli tavanı; taraf paylaşımı ile KDV ayrıca kontrol edilir."
      }
    ]
  },
  "kira-artis-orani": {
    "intro": "Aritmetik sonuç, girdiğiniz oranı mevcut kiraya uygular. TÜFE yıllık değişimi ile on iki aylık ortalamalara göre değişim farklıdır; doğru dönem/sütun seçilmelidir.",
    "exampleTitle": "Örnek: oranı doğru tutara uygulayın",
    "exampleSteps": [
      "Mevcut kira 30.000 TL; tamamen varsayımsal oran %25 olsun.",
      "Artış tutarı 30.000 × 0,25 = 7.500 TL; yeni tutar 37.500 TL.",
      "Bu örnek güncel TÜFE veya belirli sözleşmeniz için uygulanabilir artış kararı değildir."
    ],
    "result": "Türk Borçlar Kanunu m.344 kapsamında sözleşme ve yenileme koşulları ayrıca incelenir. Araç kira tespit davası, uyarlama veya tahliye değerlendirmesi yapmaz.",
    "checks": [
      "Yenileme tarihine uygun veri dönemini kontrol edin.",
      "Yıllık TÜFE değişimi yerine gereken on iki aylık ortalama serisini seçin.",
      "Sözleşme ve özel durum için hukuki değerlendirme gerekebilir."
    ],
    "sources": [
      {
        "label": "6098 sayılı Türk Borçlar Kanunu",
        "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf",
        "scope": "m.310 el değiştirme, m.344 kira bedeli; belirli dosyanın tahliye sonucu veya uygulanacak kira bedeli hesaplanmaz."
      },
      {
        "label": "TÜİK · Veri Portalı / TÜFE",
        "url": "https://veriportali.tuik.gov.tr/",
        "scope": "TÜFE endeksi, yıllık değişim ve on iki aylık ortalamalara göre değişim farklı göstergelerdir; dönem ve sütun adı kontrol edilmelidir."
      }
    ]
  },
  "altin-bazli-konut": {
    "intro": "Konut bedelini gram karşılığına ve altın birikimini hedef peşinat tutarına çevirir. Peşinat oranı bankanın kabul edeceği kredi oranı değildir.",
    "exampleTitle": "Örnek: gram bütçesi ve peşinat açığı",
    "exampleSteps": [
      "5.000.000 TL konut ve varsayımsal 5.000 TL/gram referans fiyatı: konut 1.000 gram eder.",
      "250 gram birikim 1.250.000 TL; %30 hedef peşinat 1.500.000 TL’dir.",
      "Birikim peşinatın %83,33’ünü karşılar; eksik peşinat 250.000 TL. Aynı %30 oranıyla matematiksel konut bütçesi yaklaşık 4.166.667 TL olur."
    ],
    "result": "Gram referansı altının gerçek bozdurma bedeli değildir. Alış/satış farkı, işçilik, masraflar ve bankanın kredi limiti bu sonuçta yoktur.",
    "checks": [
      "Fiyatın tarihini ve alış/satış yönünü kontrol edin.",
      "Elinizdeki altının saf gram eşdeğeri ile ürün adedini karıştırmayın.",
      "Peşinat dışında alım gideri için nakit bırakın."
    ],
    "sources": [
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      },
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      }
    ]
  },
  "hisseli-tapu": {
    "intro": "Pay/payda oranının alan ve değer üzerindeki matematiksel karşılığını gösterir. Bu tutar belirli oda, kat veya bölümü müstakilen satın aldığınız anlamına gelmez.",
    "exampleTitle": "Örnek: pay ile kullanım alanı farklıdır",
    "exampleSteps": [
      "120 m² toplam alan, 6.000.000 TL değer ve 1/4 pay için oran %25’tir.",
      "Matematiksel alan karşılığı 30 m²; değer karşılığı 1.500.000 TL olur.",
      "Bu sonuç binanın belli 30 m²’lik bölümünün size ait olduğunu veya payın bu tutara satılabildiğini kanıtlamaz."
    ],
    "result": "Mülkiyet türünü, payı ve varsa kullanım düzenlemesini tapu ve sözleşme kayıtlarıyla doğrulayın. Miras payı için tahmin yerine yetkili belgedeki oranı kullanın.",
    "checks": [
      "Payda sıfır olamaz; pay/payda tapu kaydıyla aynı olmalı.",
      "Toplam parsel alanı ile bağımsız bölüm alanını karıştırmayın.",
      "Hukuki kullanım hakkını matematiksel alan hesabından çıkarmayın."
    ],
    "sources": [
      {
        "label": "TKGM · Parsel Sorgu açıklaması",
        "url": "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/parsel-sorgulama",
        "scope": "Taşınmazın konumunu kontrol etmek için; güncel malik, yetki ve kısıtlamaların tamamına ilişkin tapu incelemesinin yerine geçmez."
      },
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      }
    ]
  },
  "kredi": {
    "intro": "Eşit taksitli sabit faiz formülü kullanılır. Ek gider toplam ödemeye eklenir; bankanın yıllık maliyet oranını veya ara ödemeli planını yeniden üretmez.",
    "exampleTitle": "Örnek: ilk ayda anapara neden az azalır?",
    "exampleSteps": [
      "2.000.000 TL kredi, aylık %2,5 ve 120 ay için aylık taksit yaklaşık 52.724 TL.",
      "İlk ay faiz 50.000 TL; taksitin yaklaşık 2.724 TL’si anaparayı azaltır.",
      "Sıfır ek giderle toplam taksit yaklaşık 6.326.830 TL. 25.000 TL ek gider girilirse toplam ödeme yaklaşık 6.351.830 TL olur."
    ],
    "result": "Aylık %2,5 oran, yıllık %2,5 değildir. Bu ödeme kapasitesi hesabı bankanın onaylayacağı limit veya gerçek teklif değildir.",
    "checks": [
      "Bankanın aylık oranını ve tam ay vadesini girin.",
      "Ek gideri ödeme planında zaten saydıysanız iki kez eklemeyin.",
      "Sigorta, ekspertiz ve diğer maliyetleri yazılı teklifle doğrulayın."
    ],
    "sources": [
      {
        "label": "Ticaret Bakanlığı · Konut finansmanı bilgilendirmesi",
        "url": "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/konut-finansmani-sozlesmeleri-hakkinda-bilgilendirme",
        "scope": "Sözleşme öncesi bilgi, ödeme planı ve finansman koşulları; bankanın gerçek teklifi ayrıca alınmalıdır."
      }
    ]
  },
  "mevduat": {
    "intro": "Yıllık brüt oran, seçilen gün sayısına 365 gün esasıyla uygulanır; stopaj yalnız faizden düşülür. Örnek oranlar bankanın güncel teklifi veya mevzuat teyidi değildir.",
    "exampleTitle": "Örnek: 32 günlük net faiz",
    "exampleSteps": [
      "1.000.000 TL × %39 × 32 / 365 = 34.191,78 TL brüt faiz.",
      "Yalnız örnek olarak %17,5 stopaj seçilirse 5.983,56 TL kesinti; 28.208,22 TL net faiz.",
      "Vade sonu toplam yaklaşık 1.028.208,22 TL. Form ekranı TL tutarını tam sayıya yuvarlayabilir."
    ],
    "result": "Oranın 32 gün sonra da aynı kalacağı varsayılmaz. Bir bölümüne faiz işlemeyen hesaplarda toplam bakiye yerine gerçekten faiz işleyecek anaparayı kullanın.",
    "checks": [
      "Yıllık brüt faiz ile net/aylık teklif ayrımını doğrulayın.",
      "Stopajı hesap açılış/yenileme tarihi ve vade için bankadan kontrol edin.",
      "Erken kapama, kampanya süresi ve faizsiz bakiye şartını okuyun."
    ],
    "sources": [
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      },
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      }
    ]
  },
  "net-satis": {
    "intro": "Satış tutarından kalan borç ve girdiğiniz tüm satış giderleri TL olarak düşülür. Araç otomatik vergi, yasal oran veya satış garantisi üretmez.",
    "exampleTitle": "Örnek: satış bedeli elde kalan nakit değildir",
    "exampleSteps": [
      "5.000.000 TL satış bedeli; 1.200.000 TL kalan borç, 120.000 TL hizmet, 50.000 TL hazırlık, 30.000 TL taşınma ve 100.000 TL diğer gider.",
      "Toplam çıkış 1.500.000 TL; elde kalan yaklaşık net nakit 3.500.000 TL.",
      "Bu tutar yatırım kârı değildir; ilk alış bedeli ve geçmiş giderler bu modelde düşülmez."
    ],
    "result": "Diğer gider kalemine size ait harç, varsa ilgili gelir yılına göre hesaplanmış vergi ve borç kapama ek maliyetlerini yalnız bir kez ekleyin. Giderler satıştan yüksekse sonuç negatif olabilir.",
    "checks": [
      "Borç kapama tutarını planlanan gün için bankadan alın.",
      "Hizmet bedelini KDV ve taraf paylaşımıyla doğrulayın.",
      "Vergi yükümlülüğünü GİB rehberi ve kişisel durumunuzla kontrol edin."
    ],
    "sources": [
      {
        "label": "GİB · Hazır Beyan rehberleri",
        "url": "https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html",
        "scope": "Kira ve gayrimenkul elden çıkarma gelirinin beyanını ilgili gelir yılı rehberinden kontrol etmek için; kişiye özel vergi hesaplaması yapılmaz."
      },
      {
        "label": "Ticaret Bakanlığı · Taşınmaz ticareti ve hizmet bedeli",
        "url": "https://afyon.ticaret.gov.tr/basvurular/tasinmaz-ticareti-yetki-belgesi-verilmesi",
        "scope": "Alım satıma aracılıkta toplam hizmet bedeli tavanı; taraf paylaşımı ile KDV ayrıca kontrol edilir."
      },
      {
        "label": "492 sayılı Harçlar Kanunu · (4) sayılı tarife",
        "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.492.pdf",
        "scope": "Tapu işlemleri için özellikle 20/a; hesap örneği işlem gününün resmî tahakkuku değildir."
      }
    ]
  },
  "tcmb-ilan": {
    "intro": "İlanın birim fiyatını TCMB il göstergesiyle aynı alan türünde kıyaslar. İl göstergesinden sapma, mahalle emsali veya ekspertiz sonucu değildir.",
    "exampleTitle": "Örnek: brüt ve yaklaşık net kıyas aynı farkı göstermeli",
    "exampleSteps": [
      "Tamamen örnek veri: 5.000.000 TL ilan, 125 m² brüt ve 100 m² net. İlan fiyatı 40.000 TL/brüt m² ve 50.000 TL/net m².",
      "TCMB il göstergesini yalnız örnek olarak 32.000 TL/brüt m² alırsak brüt fark %25 olur.",
      "İlanın 125/100 = 1,25 katsayısıyla türetilen yaklaşık net gösterge 40.000 TL/net m²; net kıyas da %25 fark verir."
    ],
    "result": "32.000 TL burada canlı TCMB verisi değildir. Türetilen net karşılık TCMB’nin yayımladığı net seri değildir; aynı brüt kıyasın ilanın alan oranıyla ifadesidir. Brüt/net bilgisi eksikse tahminle tamamlamayın.",
    "checks": [
      "Şehir, veri dönemi ve TL/brüt m² birimini kontrol edin.",
      "Forma girdiğiniz ilan fiyatını ve alan bilgilerini kaynak ilandan yeniden kontrol edin.",
      "Kira göstergesinde birim doğrulanmadan alanla çarpım yapmayın.",
      "KFE endeks puanını bu hesapta TL/m² yerine kullanmayın."
    ],
    "sources": [
      {
        "label": "TCMB · KFE metaverisi",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES",
        "scope": "Endeksin kapsamı ve yöntemi; tek taşınmazın satış veya ekspertiz bedeli değildir."
      },
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      },
      {
        "label": "TKGM · Kat irtifakı ve kat mülkiyeti genelgesi",
        "url": "https://www.tkgm.gov.tr/duyurular/kat-irtifaki-ve-kat-mulkiyeti-genelgesi",
        "scope": "Kat irtifakı/kat mülkiyeti işlemleri ve belge kapsamı; belediye proje dosyası ve fiilî uygunluk ayrıca incelenir."
      }
    ]
  },
  "tuik-karsilastir": {
    "intro": "TÜİK’in geçmiş dönem göstergelerini aynı süre ve ölçüyle karşılaştırır. Yüzdelik geçmiş getiriye girdiğiniz tutarın uygulanması kişisel hesap ekstresi değildir.",
    "exampleTitle": "Örnek: nominal tutar ile reel değer ayrı okunur",
    "exampleSteps": [
      "Varsayımsal nominal getiri %20 ise 100.000 TL için göstergeye göre nominal tutar 120.000 TL olur.",
      "Aynı dönem TÜFE artışı varsayımsal %25 ise reel değer 120.000 / 1,25 = 96.000 TL; reel fark −4.000 TL, oran −%4.",
      "TÜİK’in doğrudan yayımladığı reel oranı kullanıyorsanız tekrar enflasyon düşmeyin."
    ],
    "result": "TÜİK mevduat serisi brüttür; bankanızın stopaj sonrası net faiziyle aynı değildir. Altın, döviz ve piyasa göstergelerindeki alış/satış farkı ile kişisel işlem maliyetleri ayrıca dikkate alınır.",
    "checks": [
      "1/3/6/12 ay seçimini tüm araçlar için aynı tutun.",
      "Nominal, TÜFE ve Yİ-ÜFE sonuçlarını birbirinden ayırın.",
      "Konutunuzun kira dahil toplam getirisini bu tablonun parçası saymayın."
    ],
    "sources": [
      {
        "label": "TÜİK · Finansal yatırım araçları metaverisi",
        "url": "https://veriportali.tuik.gov.tr/tr/press/54170/metadata",
        "scope": "Geçmiş dönem brüt mevduat, BIST 100, külçe altın, dolar, euro ve DİBS için nominal/reel gösterge kapsamı; kişisel net portföy getirisi değildir."
      }
    ]
  },
  "altinla-konut": {
    "intro": "Altın birikiminin TL karşılığını il düzeyindeki konut birim fiyatına bölerek yaklaşık alan karşılığı verir. Bu alan satın alınabilir bir daire, net kullanım alanı veya kredi onayı değildir.",
    "exampleTitle": "Örnek: altın miktarından gösterge m² hesabına",
    "exampleSteps": [
      "250 saf gram ve varsayımsal 5.000 TL/gram = 1.250.000 TL referans değer.",
      "İl göstergesi yalnız örnek olarak 50.000 TL/brüt m² ise 1.250.000 / 50.000 = 25 brüt m² karşılık.",
      "İşlem giderleri ve altın alış/satış farkı bu 25 m² sonucuna dahil değildir."
    ],
    "result": "İl ortalaması mahalle ve bina fiyatı değildir. Gerçek bir ilan için toplam bedel, alan kaynağı, alım gideri ve altının net bozdurma teklifini birlikte doğrulayın.",
    "checks": [
      "Ürün adedi ile saf gram eşdeğerini karıştırmayın.",
      "Altın fiyatı ve il göstergesinin farklı tarihlere ait olabileceğini kontrol edin.",
      "Birimi TL/m² olmayan veya eksik veride alan sonucu üretmeyin."
    ],
    "sources": [
      {
        "label": "TCMB · KFE metaverisi",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES",
        "scope": "Endeksin kapsamı ve yöntemi; tek taşınmazın satış veya ekspertiz bedeli değildir."
      },
      {
        "label": "TCMB · Elektronik Veri Dağıtım Sistemi",
        "url": "https://evds3.tcmb.gov.tr/",
        "scope": "Seri adı, coğrafi kapsam, birim ve dönemi kaynaktan kontrol etmek için; banka teklifi değildir."
      }
    ]
  },
  "kira-getirisi": {
    "intro": "Brüt getiri yıllık kirayı satış fiyatına böler. Net hesap tahsil edilmeyen ayları, yıllık gideri ve girdiğiniz vergiyi düşer; paydaya alım giderlerini de ekler. TCMB il birim kira göstergesi kullanılırsa dönem ve brüt alan kapsamı sonuçta ayrıca gösterilir.",
    "exampleTitle": "Örnek: brüt oran ile net oranı ayırın",
    "exampleSteps": ["5.000.000 TL satış fiyatı ve 30.000 TL aylık kira için yıllık brüt kira 360.000 TL, brüt getiri %7,20 olur.","Bir boş ay, 30.000 TL yıllık gider ve 20.000 TL örnek vergiyle net kira 280.000 TL'ye iner.","200.000 TL alım gideriyle toplam yatırım 5.200.000 TL; net getiri yaklaşık %5,38 ve basit net amortisman 18,57 yıldır."],
    "result": "Amortisman bugünkü sabit net kira varsayımıdır; gelecekte gerçekleşecek geri ödeme tarihi değildir. TCMB il göstergesi mahalle emsali veya dairenizin kesin kirası değildir.",
    "checks": ["Bilinen sözleşme kirası varsa gösterge yerine o tutarı ve tahsil edilebilir ay sayısını kullanın.","Kiracının ödediği gideri malik giderine ikinci kez eklemeyin.","TCMB verisinde il, dönem, TL/brüt m² birimi ve çekim tarihini kontrol edin."],
    "sources": [
      {"label":"TCMB · KFE metaverisi","url":"https://www.tcmb.gov.tr/wps/wcm/connect/b4628fa9-11a7-4426-aee6-dae67fc56200/KFE-Metaveri.pdf?MOD=AJPERES","scope":"Değerlemesi yapılan konutların birim kira kapsamı, brüt alan yöntemi ve coğrafi düzey; tek konutun kesin kirası değildir."},
      {"label":"TCMB · Elektronik Veri Dağıtım Sistemi","url":"https://evds3.tcmb.gov.tr/","scope":"İl birim kira serisinin dönem, birim ve kapsamını kontrol etmek için; ilan emsali veya kira teklifi değildir."},
      {"label":"GİB · Hazır Beyan rehberleri","url":"https://intvrg.gib.gov.tr/hazirbeyan/pdflink.html","scope":"Kira gelirinin ilgili gelir yılı beyan rehberini kontrol etmek için; kişiye özel vergi hesabı değildir."}
    ],
    "faqs": [{"q":"Brüt ve net kira getirisi neden farklıdır?","a":"Brüt oran yalnız yıllık kirayı satış fiyatına böler. Net oran boşluk, gider ve girdiğiniz vergiyi düşer; alım giderlerini de yatırım tutarına ekler."},{"q":"TCMB il birim kirası evimin beklenen kirası mıdır?","a":"Hayır. İl düzeyindeki değerleme raporlarından üretilen göstergedir; mahalle, bina, kat, nitelik ve sözleşme koşullarını tek başına temsil etmez."}]
  },
  "kentsel-donusum": {
    "intro": "Bir bağımsız bölüm için yazılı yapım bedelini, aşama ödemelerini, geçici barınmayı ve yalnız doğruladığınız destek/kredi takvimini aylık nakit akışında birleştirir. Hak sahipliği, bina riski veya destek onayı hesaplanmaz.",
    "exampleTitle": "Örnek: toplam katkı ile en yüksek nakit açığı aynı değildir",
    "exampleSteps": ["2.400.000 TL yapım bedeli, 18 ay teslim süresi ve üç aşamalı ödeme planı önce aylara dağıtılır.","Geçici kira, taşınma, depozito ve diğer başlangıç giderleri ayrı nakit çıkışları olarak eklenir.","Doğrulanmış hibe, kredi ve kira desteği kendi ödeme aylarında düşülür; geç gelen destek ara dönemdeki en yüksek nakit ihtiyacını azaltmayabilir."],
    "result": "Toplam özkaynak ihtiyacı dönem toplamını, en yüksek nakit açığı ise ödeme takvimindeki en zor ayı gösterir. Destek adı veya program duyurusu kişisel onay anlamına gelmez.",
    "checks": ["Tek bağımsız bölüme düşen KDV dahil bedeli ve fiyat artış maddesini yazılı tekliften alın.","Hibe, kredi ve kira desteğinin tutarını, hak sahibini ve ödeme ayını ilgili kurumdan doğrulayın.","Teslim gecikmesi, geçici kira artışı ve kredi taksitleri için ayrı olumsuz senaryo çalıştırın."],
    "sources": urbanSources,
    "faqs": [{"q":"Araç destek hakkım olup olmadığını belirler mi?","a":"Hayır. Yalnız sizin doğruladığınız tutar ve takvimi senaryoya ekler; hak sahipliği ve başvuru onayı ilgili kurum tarafından değerlendirilir."},{"q":"En yüksek nakit açığı toplam maliyet midir?","a":"Hayır. En yüksek açık, mevcut birikim ve zamanlanmış girişler dikkate alındığında herhangi bir ayda gereken ek nakdi gösterir; toplam gider ayrı sonuçtur."}]
  }
};

export const toolMethodSteps:Record<string,[string,string,string]>={
  "kira-carpani":["Satış fiyatını ve aylık sözleşme kirasını aynı konut için yazın; aidat ve vergiyi bu brüt göstergeden düşmeyin.","Fiyatı aylık kiraya bölerek ay, yıllık kiraya bölerek yıl cinsinden çarpanı hesaplayın.","Kira artışı varsayımını ayrı senaryoda değiştirin; sonuçları net kira giderleri ve alternatif ilanlarla karşılaştırın."],
  "net-kira":["Tahsil edilebilir aylık kirayı, boş kalacak ay sayısını ve yıllık malik giderlerini belge veya makul varsayımla belirleyin.","Girdiğiniz vergi sonrası net kirayı hesaplayıp toplam alım maliyetine bölün; boşluk ve gideri iki kez saymayın.","Vergi ve boş ay varsayımlarını değiştirerek hassasiyet kontrolü yapın; kredi taksidini ayrı nakit akışında değerlendirin."],
  "metrekare":["İlan bedelini ve kullanılacak alanı belirleyin; net, brüt ve tapu alanını aynı ölçü gibi kabul etmeyin.","Toplam fiyatı seçtiğiniz m² değerine bölün ve birimi açıkça net veya brüt olarak okuyun.","İkinci ilanı aynı alan tanımıyla hesaplayın; konum, bina yaşı ve belge farklarını ayrıca not edin."],
  "reel-getiri":["Başlangıç ve bitiş konut değerini, kira akışını ve aynı dönem TÜFE değişimini ayrı girdiler olarak hazırlayın.","Nominal toplam getiri ile enflasyondan arındırılmış reel getiriyi ayrı sonuçlarda hesaplayın.","Kira, bakım ve alım-satım giderlerinin dahil olup olmadığını kontrol edin; farklı dönemleri tek seride karıştırmayın."],
  "alim-maliyeti":["Satış bedeline tapu, aracılık, ekspertiz, finansman ve doğrulanmış tadilat kalemlerini ekleyin.","Her gideri bir kez ve doğru taraf için yazın; toplam başlangıç nakit ihtiyacını satış bedelinden ayrı görün.","Belirsiz kalemleri düşük/temel/yüksek senaryoda değiştirin ve işlem tarihindeki resmî tahakkukla doğrulayın."],
  "tapu-harci":["Gerçek devir bedelini emlak vergisi değeriyle karşılaştırın ve yüksek olanı harca esas tutar olarak girin.","2026 normal satış varsayımında alıcı ve satıcı için ayrı ayrı binde 20 (%2) tutarı hesaplayın; döner sermayeyi ayrı girin.","İşlem türü, istisna ve resmî tahakkuku tapu müdürlüğü/TKGM ile kontrol edin; aritmetik sonucu ödeme emri saymayın."],
  "emlak-komisyonu":["Satış veya kira işlem türünü, sözleşmedeki bedeli ve KDV dahil olup olmadığını belirleyin.","Uygulanabilir hizmet bedeli tavanını ve taraflar arasındaki paylaşımı ayrı hesaplayın.","Yetki belgeli işletmenin yazılı sözleşmesi ve faturasındaki tutarla karşılaştırın; tarafların anlaşmasını yasal tavanla karıştırmayın."],
  "kira-artis-orani":["Mevcut kira tutarını, yenileme tarihini ve sözleşmenin ilgili dönemini kaydedin.","Seçilen resmî TÜFE oranını üst sınır olarak uygulayın; daha düşük sözleşme artışı varsa ayrıca değerlendirin.","Yeni tutarı sözleşme dönemi ve yürürlükteki mevzuatla karşılaştırın; geçmiş geçici sınırlamaları yeni döneme taşımayın."],
  "altin-bazli-konut":["Altın türünü, saf gram karşılığını ve aynı tarihteki kullanılabilir fiyatı belirleyin.","Altın birikiminin TL karşılığını aynı coğrafya ve dönemdeki konut birim fiyatına bölün.","Sonucu yaklaşık gösterge m² olarak okuyun; alış-satış farkı, masraf ve gerçek ilan koşullarını ayrıca ekleyin."],
  "hisseli-tapu":["Tapudaki pay/payda bilgisini ve hesaplanacak toplam alanı belge üzerinden doğrulayın.","Toplam alanı tapudaki pay oranıyla çarpıp matematiksel alan karşılığını bulun.","Bu sonucu mülkiyet, kullanım hakkı veya bağımsız bölüm gibi yorumlamayın; hukuki durumu tapu ve uzman incelemesiyle teyit edin."],
  "kredi":["Kredi tutarı, aylık faiz, vade ve peşin masrafı bankanın yazılı teklifinden alın.","Sabit taksit varsayımıyla taksiti ve toplam geri ödemeyi hesaplayın; aylık faizi yıllık oranla karıştırmayın.","Sigorta ve diğer giderleri ekleyip bankanın ödeme planıyla karşılaştırın; hesap sonucu kredi onayı değildir."],
  "mevduat":["Faiz işleyecek anaparayı, yıllık brüt oranı, gün sayısını ve doğru stopaj varsayımını belirleyin.","365 gün esaslı brüt faizi hesaplayıp stopajı faiz tutarından düşerek net kazancı bulun.","Valör, faizsiz bakiye, erken kapama ve yenileme koşullarını bankanın güncel teklifiyle teyit edin."],
  "net-satis":["Satış bedeli, planlanan tarihli borç kapama tutarı ve satıcıya ait giderleri ayrı listeleyin.","Borç ve giderleri satış bedelinden birer kez düşerek elde kalacak nakdi hesaplayın.","Vergi ve komisyonu kişisel durumunuza göre doğrulayın; kalan nakdi yatırım kârı olarak adlandırmayın."],
  "tcmb-ilan":["İlanın fiyat, alan türü ve il bilgisini kaydedin; kaynağın dönem ve birimini eşleştirin.","İlanın TL/m² değerini hesaplayıp TCMB il göstergesiyle aynı alan ve dönem kapsamı içinde kıyaslayın.","Farkı ekspertiz veya mahalle emsali saymayın; bina ve konum niteliklerini ayrı doğrulayın."],
  "tuik-karsilastir":["Karşılaştırılacak araçları, başlangıç-bitiş tarihini ve aynı başlangıç tutarını seçin.","Nominal getiriyi ve TÜFE/Yİ-ÜFE ile düzeltilmiş reel sonucu ayrı okuyun; stopajlı kişisel net getiriyle karıştırmayın.","Alış-satış farkı, ücret ve vergi kapsamını kontrol ederek karşılaştırmayı aynı dönem ve ölçüye getirin."],
  "altinla-konut":["Altın miktarını seçilen ürünün saf gram eşdeğerine çevirin ve fiyatın tarihini not edin.","Referans TL değerini seçilen il konut göstergesinin aynı dönem ve birimine bölün.","Bulduğunuz alanı alım gücü göstergesi sayın; net kullanım alanı, ilan bedeli veya satın alınabilir konut garantisi olarak sunmayın."],
  "kira-getirisi":["Satış bedeli, kira, tahsil edilebilir ay, malik gideri ve alım masraflarını ayrı girdiler olarak hazırlayın.","Brüt yıllık kirayı ve gider/boşluk sonrası net tutarı farklı sonuçlar halinde hesaplayın.","TCMB göstergesi kullanıldıysa dönem ve kapsamı; bilinen kira kullanıldıysa sözleşme ve tahsilatı doğrulayın."],
  "kentsel-donusum":["Yazılı yapım bedelini, aşama ödeme tarihlerini ve geçici barınma masraflarını ay bazında girin.","Yalnız kurumdan doğrulanmış destekleri gerçek ödeme zamanlarında nakit akışına ekleyin.","Toplam özkaynak ile en yüksek aylık nakit açığını ayrı okuyun; destek uygunluğunu ve bina riskini araç sonucu kabul etmeyin."]
};

export const toolDefaultFaqs:Record<string,{q:string;a:string}[]>={
  "emlak-komisyonu":[{q:"Emlakçı komisyonu hangi tutar üzerinden hesaplanır?",a:"İşlemin türüne ve sözleşmedeki satış/kira bedeline göre hesaplanır. Yasal üst sınırı, KDV durumunu ve taraflar arasındaki paylaşımı işlem tarihindeki mevzuat ve yazılı sözleşmeyle doğrulayın."},{q:"Alıcı ve satıcı komisyonu ayrı mı öder?",a:"Tarafların yükümlülüğü ve paylaşım sözleşmeye ve yürürlükteki kurallara bağlıdır. Araçtaki taraf dağılımını imzalanan sözleşmenin yerine koymayın."}],
  "kira-artis-orani":[{q:"Kira artış oranı hangi TÜFE verisine göre belirlenir?",a:"Konut kira yenilemelerinde uygulanabilir yasal üst sınır yenileme dönemi ve yürürlükteki mevzuata göre kontrol edilmelidir. Geçmiş geçici sınırları güncel döneme otomatik taşımayın."},{q:"Ev sahibi hesaplanan orandan daha az artış yapabilir mi?",a:"Sözleşme ve mevzuata bağlı olarak daha düşük bir artış kararlaştırılabilir; somut durumunuzu sözleşme ve güncel hukuk kurallarıyla değerlendirin."}],
  "altin-bazli-konut":[{q:"Altınla kaç metrekare konut alınabileceğini kesin gösterir mi?",a:"Hayır. İl düzeyindeki birim fiyatla yaklaşık gösterge alanı hesaplar; gerçek ilan, masraflar, altın bozdurma farkı ve konut niteliği dahil değildir."},{q:"Çeyrek altın ve gram altın aynı şekilde mi hesaba katılır?",a:"Ürünlerin saf altın miktarı farklıdır. Araçta ürün adedini değil, seçilen ürünün gram eşdeğerini ve güncel fiyatını doğru girmek gerekir."}],
  "hisseli-tapu":[{q:"Hisse oranı bana o büyüklükte bağımsız bölüm verir mi?",a:"Hayır. Matematiksel alan karşılığı, belirli bir dairenin veya münhasır kullanım hakkının size ait olduğunu göstermez."},{q:"Pay/payda bilgisini nereden doğrulamalıyım?",a:"Güncel tapu kaydındaki pay ve payda bilgilerini kullanın; miras veya ortaklık durumunda yetkili belgeleri ayrıca inceleyin."}],
  "kredi":[{q:"Hesaplanan taksit bankanın teklifindeki taksitle neden farklı olabilir?",a:"Araç sabit faizli eşit taksit varsayar. Banka tahsis ücreti, sigorta, vergiler, ödeme günü ve farklı ödeme planı uygulayabilir."},{q:"Kredi sonucu başvuru onayı anlamına gelir mi?",a:"Hayır. Kredi değerlendirmesi bankanın gelir, teminat ve güncel koşul incelemesine bağlıdır."}],
  "mevduat":[{q:"Mevduat hesabındaki sonuç kesin net kazanç mıdır?",a:"Yalnız girilen oran, gün ve stopaj varsayımına göre hesaplanan tahmindir. Bankanın valör, kampanya, faizsiz bakiye ve yenileme koşulları sonucu değiştirir."},{q:"Stopajı hangi oranla girmeliyim?",a:"Hesap açılış ve vade tarihine uygulanacak oranı bankanızdan veya güncel resmî mevzuattan teyit edin."}],
  "net-satis":[{q:"Net satış tutarı yatırım kârını gösterir mi?",a:"Hayır. Satış bedelinden girilen borç ve giderler düşülerek kalan nakdi gösterir; ilk alış bedeli ve geçmiş maliyetler bu hesapta yer almayabilir."},{q:"Vergi otomatik hesaplanıyor mu?",a:"Hayır. Vergi kişisel koşullara ve ilgili gelir yılı mevzuatına bağlı olduğundan doğrulanmış tutarı ayrıca değerlendirin."}],
  "tcmb-ilan":[{q:"İl göstergesi dairenin doğru piyasa fiyatını verir mi?",a:"Hayır. İl veya bölge ortalaması tek konutun, mahallenin ya da ekspertiz değerinin yerine geçmez."},{q:"Net ve brüt metrekareyi karıştırırsam ne olur?",a:"Birim fiyat kıyası yanıltıcı olur. İki değeri aynı alan tanımına getirmeden fiyat farkı yorumlanmamalıdır."}],
  "tuik-karsilastir":[{q:"Reel getiri ile nominal getiri arasındaki fark nedir?",a:"Nominal getiri fiyat değişimini, reel getiri ise seçilen enflasyon ölçütüyle düzeltilmiş satın alma gücü değişimini gösterir."},{q:"TÜİK karşılaştırması kişisel net kazancımı verir mi?",a:"Hayır. Yayımlanan göstergeler kişisel işlem tarihi, vergi, komisyon ve alış-satış farklarını kapsamayabilir."}],
  "altinla-konut":[{q:"Hesaplanan metrekare gerçek alım alanı mıdır?",a:"Hayır. İl göstergesinden türetilen yaklaşık karşılıktır; gerçek konut alanı veya alınabilir bir daire garantisi değildir."},{q:"Altın ve konut verileri aynı döneme ait olmayabilir mi?",a:"Evet. Altın fiyatı ve konut göstergesinin yayın dönemi farklı olabilir; sonuçta iki tarihin de kontrol edilmesi gerekir."}]
};

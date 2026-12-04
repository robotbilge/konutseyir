import {ArrowUpRight} from 'lucide-react';
import {guidesByPublication, publicationDate} from '../lib/guide-publication-order';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  dateStyle: 'medium',
  timeZone: 'Europe/Istanbul',
});

function articleVisual(guide: (typeof guidesByPublication)[number]) {
  if (guide.slug === 'arsa-imar-durumu-nasil-okunur') {
    return {src:'/images/editorial/land-zoning.svg',alt:'Arsa parseli, plan sınırı ve yapılaşma koşullarını gösteren özgün çizim'};
  }
  if (guide.slug === 'ev-alirken-yonetim-plani-ve-apartman-kararlari') {
    return {src:'/images/editorial/management-plan.svg',alt:'Apartman yönetim planı ve ortak giderleri gösteren özgün çizim'};
  }
  const searchText = `${guide.title} ${guide.summary}`.toLocaleLowerCase('tr-TR');
  if (/tapu|ipotek|vergi|borç|miras|önalım|iskan|kat mülkiyeti|teminat|evrak|belge/.test(searchText)) {
    return {
      src: '/images/editorial/purchase-plan.svg',
      alt: 'Konut alımındaki belge kontrolünü gösteren özgün çizim',
    };
  }
  if (/kira|kiracı|kiralama|depozito|kredi|faiz|getiri|hesap|mevduat|bütçe|maliyet|taksit/.test(searchText)) {
    return {
      src: '/images/editorial/investment-returns.svg',
      alt: 'Konut bütçesi, kira ve getiri karşılaştırmasını gösteren özgün çizim',
    };
  }
  return {
    src: '/images/editorial/sales-radar.svg',
    alt: 'Şehir ve konut piyasası verilerini gösteren özgün çizim',
  };
}

const latestArticles = guidesByPublication
  .map(guide => ({guide, date: publicationDate(guide)}))
  .filter(({date}) => Number.isFinite(Date.parse(date)))
  .slice(0, 3);

export function LatestArticles() {
  return (
    <section className="latest-news latest-articles" aria-labelledby="latest-articles-title">
      <header>
        <div>
          <p className="eyebrow">MAKALELER</p>
          <h2 id="latest-articles-title">Konut gündemindeki son yazılar</h2>
        </div>
        <a href="/rehber/">Tüm makaleler <ArrowUpRight aria-hidden="true"/></a>
      </header>
      <div className="latest-article-grid">
        {latestArticles.map(({guide, date}, index) => {
          const visual = articleVisual(guide);
          return (
            <article key={guide.slug}>
              <div className="latest-article-image">
                <img
                  src={visual.src}
                  alt={visual.alt}
                  width="1200"
                  height="720"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
              <div className="latest-article-copy">
                <small><time dateTime={date}>{dateFormat.format(new Date(date))}</time> · KonutSeyir</small>
                <h3><a href={`/rehber/${guide.slug}/`}>{guide.title}</a></h3>
                <p>{guide.summary}</p>
                <a className="latest-article-read" href={`/rehber/${guide.slug}/`}>Makaleyi oku <ArrowUpRight aria-hidden="true"/></a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

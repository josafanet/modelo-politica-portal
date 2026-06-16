import { PhotoGrid } from './PhotoGrid.jsx';
import helenaImage from '../assets/images/helena-presidente.png';
import newsImage from '../assets/images/imagem-passiata.png';
import socialImage from '../assets/images/um-de-nos.png';

function FeatureImage() {
  return (
    <div className="feature-image">
      <img
        alt="Imagem da noticia principal sobre seguranca e gestao"
        className="feature-image__asset"
        src={newsImage}
      />
    </div>
  );
}

function SupportBanner({ support }) {
  return (
    <section className="support-block">
      <h2>{support.title}</h2>
      <div className="support-card">
        <div className="support-card__portrait">
          <img
            alt="Presidente Helena Prado"
            className="support-card__image"
            src={helenaImage}
          />
        </div>
        <div className="support-card__copy">
          <span>presidente</span>
          <strong>{support.name}</strong>
          <em>{support.role}</em>
          <p>{support.quote}</p>
        </div>
        <div className="support-card__number">220</div>
      </div>
    </section>
  );
}

export function NewsSection({ campaign }) {
  return (
    <main className="content-main">
      <section className="latest-news" id="noticias">
        <h1>ULTIMAS NOTICIAS</h1>
        <div className="news-feature">
          <FeatureImage />
          <article>
            <h2>{campaign.featureNews.title}</h2>
            <time>{campaign.featureNews.date}</time>
            <p>{campaign.featureNews.excerpt}</p>
            <a className="read-more" href="#noticia-principal">
              LEIA MAIS
            </a>
          </article>
        </div>
        <div className="news-list">
          {campaign.news.map((item) => (
            <a href="#noticias" key={item}>
              {item}
            </a>
          ))}
        </div>
      </section>

      <section className="social-banner">
        <div className="social-banner__copy">
          <strong>Seja um(a) de nos nas redes sociais!</strong>
          <a href="#social">SAIBA MAIS</a>
          <span className="dots">● ● ●</span>
        </div>
        <div className="social-banner__art">
          <img
            alt="Convite para participar das redes sociais"
            className="social-banner__image"
            src={socialImage}
          />
        </div>
      </section>

      <div className="lower-content">
        <div>
          <SupportBanner support={campaign.support} />
          <div className="campaign-strip">
            <span className="brand__script">Eduardo Martins</span>
            <strong>2210</strong>
            <span>ordem e futuro</span>
          </div>
        </div>
        <PhotoGrid photos={campaign.gallery} />
      </div>
    </main>
  );
}

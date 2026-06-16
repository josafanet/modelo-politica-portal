export function CTAButtons({ items }) {
  return (
    <section className="site-shell cta-row" aria-label="Acoes da campanha">
      {items.map((item) => (
        <a
          aria-label={`${item.eyebrow} ${item.label}`}
          className={`cta-card cta-card--${item.tone}`}
          href="#doacoes"
          key={item.label}
        >
          <span>{item.eyebrow}</span>
          <strong>{item.label}</strong>
        </a>
      ))}
      <div className="share-box" aria-label="Redes sociais">
        {['f', 't', 'g+', 'yt', 'in', '@'].map((item) => (
          <a href="#social" key={item}>
            {item}
          </a>
        ))}
        <span className="share-pill">Compartilhar 486 mil</span>
        <span className="share-pill">Tweetar 890</span>
      </div>
    </section>
  );
}

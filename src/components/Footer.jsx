export function Footer({ campaign }) {
  return (
    <footer className="footer">
      <div className="site-shell footer__inner">
        <a className="brand brand--footer" href="#home" aria-label="Eduardo Martins 2210">
          <span className="brand__script">{campaign.candidate}</span>
          <span className="brand__number">{campaign.number}</span>
          <span className="brand__office">
            {campaign.office}
            <strong>{campaign.party}</strong>
          </span>
        </a>
        <div className="footer-mark">
          <span className="party-mark__sun">22</span>
          <strong>AN 22</strong>
        </div>
        <div className="footer-social">
          {['f', 't', 'g+', 'yt', 'in', '@'].map((item) => (
            <a href="#social" key={item}>
              {item}
            </a>
          ))}
          <span>Compartilhar 486 mil</span>
        </div>
      </div>
    </footer>
  );
}

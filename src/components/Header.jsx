export function Header({ campaign }) {
  return (
    <header className="topbar">
      <div className="site-shell topbar__inner">
        <a className="brand" href="#home" aria-label="Eduardo Martins 2210">
          <span className="brand__script">{campaign.candidate}</span>
          <span className="brand__number">{campaign.number}</span>
          <span className="brand__office">
            {campaign.office}
            <strong>{campaign.party}</strong>
          </span>
        </a>

        <form className="newsletter" aria-label="Newsletter">
          <label htmlFor="newsletter-email">{campaign.newsletterTitle}</label>
          <div className="newsletter__control">
            <input id="newsletter-email" type="email" placeholder="Endereco de Email" />
            <button type="submit" aria-label="Enviar email">
              {'->'}
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}

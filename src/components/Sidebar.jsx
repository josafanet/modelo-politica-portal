import profileImage from '../assets/images/foto-redes.png';

export function Sidebar({ campaign }) {
  return (
    <aside className="sidebar">
      <section className="panel">
        <h2>QUEM SOU</h2>
        <p>{campaign.biography}</p>
        <a className="text-link" href="#biografia">
          Leia minha biografia
        </a>
      </section>

      <section className="panel">
        <h2>PROXIMOS COMPROMISSOS</h2>
        <div className="event-list">
          {campaign.events.map((event) => (
            <article className="event" key={event.title}>
              <time>
                <strong>{event.day}</strong>
                <span>{event.month}</span>
              </time>
              <div>
                <h3>{event.title}</h3>
                <p>{event.time}</p>
                <p>{event.place}</p>
              </div>
            </article>
          ))}
        </div>
        <a className="text-link" href="#agenda">
          Ver todos os eventos
        </a>
      </section>

      <section className="panel social-card">
        <div className="social-card__header">
          <img
            alt="Perfil de Eduardo Martins nas redes sociais"
            className="social-card__avatar"
            src={profileImage}
          />
          <div>
            <strong>Eduardo Martins</strong>
            <small>perfil verificado</small>
          </div>
        </div>
        <p>{campaign.socialPost}</p>
        <div className="social-card__faces">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>
    </aside>
  );
}

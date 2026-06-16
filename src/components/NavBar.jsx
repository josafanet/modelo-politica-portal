import { useState } from 'react';

export function NavBar({ items }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Navegacao principal">
      <div className="site-shell nav__mobilebar">
        <button
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          className="nav__toggle"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={isOpen ? 'site-shell nav__inner nav__inner--open' : 'site-shell nav__inner'}
        id="primary-navigation"
      >
        {items.map((item, index) => (
          <a
            className={index === 0 ? 'nav__item nav__item--active' : 'nav__item'}
            href={`#${item.toLowerCase()}`}
            key={item}
            onClick={() => setIsOpen(false)}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

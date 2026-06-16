import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

describe('Eduardo Martins campaign portal', () => {
  test('renders the fictional conservative campaign identity and portal sections', () => {
    const html = renderToString(<App />);

    expect(html).toContain('Eduardo Martins');
    expect(html).toContain('2210');
    expect(html).toContain('Deputado Federal');
    expect(html).toContain('Alianca Nacional');
    expect(html).toContain('ordem');
    expect(html).toContain('futuro');
    expect(html).toContain('Faca sua doacao');
    expect(html).toContain('Participe da campanha');
    expect(html).toContain('Plano de governo');
    expect(html).toContain('ULTIMAS NOTICIAS');
    expect(html).toContain('QUEM SOU');
    expect(html).toContain('PROXIMOS COMPROMISSOS');
    expect(html).toContain('GALERIA DE FOTOS');
  });

  test('keeps the stylesheet free from forbidden warm danger accents', () => {
    const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8').toLowerCase();
    const forbidden = [
      'color: red',
      'background: red',
      'border-color: red',
      '#f00',
      '#ff0000',
      'crimson',
      'scarlet',
      'maroon',
      'tomato',
    ];

    for (const token of forbidden) {
      expect(css).not.toContain(token);
    }
  });

  test('matches the hero image typography and color treatment for brand name and number', () => {
    const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');

    expect(css).toContain('font-family: "Montserrat", "Aptos Display", "Trebuchet MS", sans-serif;');
    expect(css).toContain('font-style: normal;');
    expect(css).toContain('color: var(--gold);');
    expect(css).toContain('.campaign-strip strong');
  });

  test('keeps the top brand compact with upper spacing for newsletter room', () => {
    const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');

    expect(css).toContain('padding-top: 16px;');
    expect(css).toContain('.topbar .brand__script');
    expect(css).toContain('font-size: clamp(1.95rem, 4vw, 3.35rem);');
    expect(css).toContain('.topbar .brand__number');
    expect(css).toContain('font-size: clamp(2.25rem, 4.7vw, 3.75rem);');
    expect(css).toContain('@media (max-width: 620px)');
    expect(css).toContain('padding-top: 18px;');
  });

  test('is configured for GitHub Pages deployment', () => {
    const viteConfig = readFileSync(new URL('../vite.config.js', import.meta.url), 'utf8');
    const workflow = readFileSync(new URL('../.github/workflows/deploy-pages.yml', import.meta.url), 'utf8');

    expect(viteConfig).toContain("base: './'");
    expect(workflow).toContain('actions/configure-pages@v5');
    expect(workflow).toContain('actions/upload-pages-artifact@v4');
    expect(workflow).toContain('actions/deploy-pages@v4');
    expect(workflow).toContain('path: ./dist');
  });

  test('renders an accessible mobile hamburger menu trigger', () => {
    const html = renderToString(<App />);

    expect(html).toContain('aria-label="Abrir menu"');
    expect(html).toContain('aria-controls="primary-navigation"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('id="primary-navigation"');
  });

  test('uses banner-01.png as the main campaign banner', () => {
    const html = renderToString(<App />);

    expect(html).toContain('class="hero__banner"');
    expect(html).toContain('alt="Banner principal da campanha Eduardo Martins 2210"');
    expect(html).toContain('banner-01');
  });

  test('uses supplied image assets in news, social, support, and profile areas', () => {
    const html = renderToString(<App />);

    expect(html).toContain('imagem-passiata');
    expect(html).toContain('um-de-nos');
    expect(html).toContain('helena-presidente');
    expect(html).toContain('foto-redes');
    expect(html).toContain('alt="Imagem da noticia principal sobre seguranca e gestao"');
    expect(html).toContain('alt="Convite para participar das redes sociais"');
    expect(html).toContain('alt="Presidente Helena Prado"');
    expect(html).toContain('alt="Perfil de Eduardo Martins nas redes sociais"');
  });
});

# Political News Portal Design

## Goal

Build a professional React/Vite website and news portal for a fictional conservative 2026 candidate, using the supplied reference image as the visual model for layout, hierarchy, density, and interaction patterns.

## Visual Reference Reading

The reference uses a classic campaign portal structure:

- Dark blue top band with candidate signature, large campaign number, office/party label, and newsletter signup.
- Light gray horizontal navigation bar with boxed tabs and a highlighted Home item.
- Large hero image with candidate portrait and a huge campaign slogan layered over the lower half.
- Three wide rectangular action buttons immediately under the hero.
- Light gray content background with a three-column portal layout.
- Left sidebar for short biography, upcoming events, and social feed.
- Center content for latest news, campaign banner, endorsements, and footer campaign strip.
- Right-side photo grid.
- Dark blue footer repeating the candidate identity and social controls.

## Approved Identity

The site will use a fictional conservative campaign:

- Candidate: Eduardo Martins
- Number: 2210
- Office: Deputado Federal
- Party: Alianca Nacional
- Slogan: ordem e futuro
- Editorial tone: conservative, institutional, public-safety oriented, pro-family, pro-entrepreneurship, pro-agro, education-focused, and fiscally responsible.

All people, places, news, organizations, and political data are fictional.

## Color Rules

The user explicitly approved the direction with one hard constraint: do not use red.

Allowed palette:

- Dark institutional blue for header/footer.
- Bright blue for active navigation and institutional CTA.
- Green for donation/campaign-positive CTA and slogan word.
- Yellow/gold for participation CTA and slogan word.
- White, off-white, gray, and charcoal for structure and text.

Forbidden:

- No red backgrounds, red text, red icons, red borders, or red accent colors.
- No red-like hex values in project CSS such as `#f00`, `#ff0000`, `red`, `crimson`, `scarlet`, `maroon`, or `tomato`.

## Page Structure

The first screen must mirror the reference:

1. Header
   - Dark blue horizontal band.
   - Left identity block: signature-style candidate name, bold number, office/party line.
   - Right newsletter box with email input and arrow button.

2. Navigation
   - Full-width light gray boxed nav.
   - Items: Home, Biografia, Manifesto, Agenda, Noticias, Galeria, Downloads, Doacoes, Contato.
   - Home active in bright blue.

3. Hero
   - Large horizontal white/gray hero area.
   - Fictional candidate portrait/illustration positioned center-left.
   - Giant lowercase slogan `ordem e futuro` with green/yellow/blue word treatment.
   - Small fictional party mark on right.

4. CTA Row
   - Three wide flat buttons:
   - Faca sua doacao
   - Participe da campanha
   - Plano de governo

5. Main Portal
   - Left sidebar: Quem sou, Proximos compromissos, social feed.
   - Center: Ultimas noticias, feature story, campaign social banner, Eduardo Martins apoia.
   - Right: photo grid titled Galeria de fotos.

6. Footer
   - Dark blue band repeating identity, party mark, and social buttons.

## React Architecture

Use React + Vite with focused components:

- `src/App.jsx`: page composition.
- `src/data/campaign.js`: all fictional campaign content and arrays.
- `src/components/Header.jsx`: top band and newsletter.
- `src/components/NavBar.jsx`: menu tabs.
- `src/components/Hero.jsx`: portrait, slogan, party mark.
- `src/components/CTAButtons.jsx`: three action blocks.
- `src/components/Sidebar.jsx`: biography, commitments, social feed.
- `src/components/NewsSection.jsx`: main news and support banners.
- `src/components/PhotoGrid.jsx`: image grid.
- `src/components/Footer.jsx`: bottom identity and social controls.
- `src/styles.css`: visual system and responsive layout.

Use inline SVG/data assets or local deterministic CSS/SVG visual assets for fictional portraits and thumbnails so the project remains self-contained.

## Responsiveness

Desktop should be visually closest to the reference, with a fixed max-width centered container.

Mobile should preserve all content and stack sections in this order:

1. Header identity
2. Newsletter
3. Horizontal scroll nav
4. Hero
5. CTA buttons
6. News
7. Sidebar
8. Photo grid
9. Footer

## Testing And Verification

Tests must prove:

- The approved fictional identity renders.
- The nav, CTA labels, news section, sidebar, gallery, and footer render.
- The stylesheet does not contain forbidden red terms or common red hex values.

Manual verification must include:

- `npm run test`
- `npm run build`
- Browser preview or screenshot check after implementation.

## Self-Review

- No placeholders remain.
- Scope is a single React/Vite portal home page, not a CMS or multi-page campaign platform.
- The no-red constraint is explicit and testable.
- The page uses fictitious content only.
- The visual structure matches the supplied reference at the level of layout, section order, density, and color distribution.

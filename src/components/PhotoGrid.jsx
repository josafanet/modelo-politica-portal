export function PhotoGrid({ photos }) {
  return (
    <aside className="photo-column">
      <h2>GALERIA DE FOTOS</h2>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <figure className={`photo-tile photo-tile--${(index % 4) + 1}`} key={photo}>
            <span>{photo}</span>
          </figure>
        ))}
      </div>
    </aside>
  );
}

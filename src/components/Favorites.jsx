export default function Favorites({ favorites, onRemove }) {
  return (
    <section className="favorites">
      <h2>Избранное</h2>
      {favorites.length === 0 ? (
        <p id="favorites-empty">Пока пусто</p>
      ) : (
        <ul id="favorites-list">
          {favorites.map((title) => (
            <li key={title}>
              {title}{' '}
              <button className="remove-fav-btn" onClick={() => onRemove(title)}>✕</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

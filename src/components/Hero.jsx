export default function Hero({ onOpen, onShows }) {
  return (
    <section className="hero">
      <div className="orbit" aria-hidden="true"><span className="planet"></span></div>
      <h1>Путешествие к звёздам, не выходя из города</h1>
      <p>Купол диаметром 18 метров, 9 000 звёзд на небе и живой рассказ астронома.</p>
      <div className="hero-actions">
        <button className="btn" onClick={onShows}>Выбрать сеанс</button>
        <button className="btn btn-ghost" onClick={onOpen}>Вечер в обсерватории</button>
      </div>
    </section>
  )
}

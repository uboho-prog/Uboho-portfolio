const FOCUS_AREAS = [
  'SOFTWARE ENGINEERING',
  'INTELLIGENT SYSTEMS',
  'SECURITY BY DESIGN',
  'USEFUL PRODUCTS',
]

function TickerGroup() {
  return (
    <div className="ticker-group">
      {FOCUS_AREAS.map((area) => (
        <span className="ticker-item" key={area}>
          <span>{area}</span>
          <b>✳</b>
        </span>
      ))}
    </div>
  )
}

function Ticker() {
  return (
    <section className="ticker" aria-label="Areas of focus">
      <div className="ticker-track mono" aria-hidden="true">
        <TickerGroup />
        <TickerGroup />
      </div>
      <span className="visually-hidden">
        Areas of focus: software engineering, intelligent systems, security by
        design and useful products.
      </span>
    </section>
  )
}

export default Ticker

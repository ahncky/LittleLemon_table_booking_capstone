export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Chicago neighborhood dining</p>
        <h1 id="hero-title">Reserve a table at Little Lemon</h1>
        <p>
          Choose a date, party size, and time. The form updates available times
          and checks the details before sending your reservation.
        </p>
      </div>
      <div className="hero-panel" aria-label="Little Lemon reservation highlights">
        <strong>Fresh Mediterranean plates</strong>
        <span>Open Tuesday to Sunday</span>
        <span>Indoor and patio seating</span>
      </div>
    </section>
  );
}

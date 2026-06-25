export default function BookingConfirmation({ booking, onReset }) {
  return (
    <section className="confirmation" aria-labelledby="confirmation-title">
      <p className="eyebrow">Confirmed</p>
      <h2 id="confirmation-title">Your table is reserved</h2>
      <p>
        Thank you, {booking.name}. We sent a confirmation to {booking.email}.
      </p>
      <dl className="confirmation-details">
        <div>
          <dt>Date</dt>
          <dd>{booking.date}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{booking.time}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{booking.occasion}</dd>
        </div>
        <div>
          <dt>Seating</dt>
          <dd>{booking.seating}</dd>
        </div>
      </dl>
      <button className="secondary-button" type="button" onClick={onReset}>
        Make another reservation
      </button>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { validateReservation } from '../utils/validation.js';

const occasions = ['Birthday', 'Anniversary', 'Business meal', 'Casual dinner'];

const initialForm = {
  name: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  occasion: 'Casual dinner',
  seating: 'Indoor'
};

export default function BookingForm({
  availableTimes,
  minDate,
  onDateChange,
  onSubmit,
  selectedDate
}) {
  const [form, setForm] = useState(() => ({ ...initialForm, date: selectedDate }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedTimeIsAvailable = useMemo(
    () => !form.time || availableTimes.includes(form.time),
    [availableTimes, form.time]
  );

  function updateField(event) {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };

    if (name === 'date') {
      nextForm.time = '';
      onDateChange(value);
    }

    setForm(nextForm);

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const nextErrors = validateReservation(form, availableTimes, minDate);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const accepted = await onSubmit(form);
    setIsSubmitting(false);

    if (!accepted) {
      setSubmitError('We could not complete the reservation. Please try another time.');
    }
  }

  return (
    <section className="booking-section" aria-labelledby="booking-title">
      <div className="section-heading">
        <p className="eyebrow">Reservations</p>
        <h2 id="booking-title">Book your table</h2>
        <p>
          Required fields are marked with an asterisk. Available times update
          after you choose a date.
        </p>
      </div>

      <form id="booking-form" className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Field error={errors.name} id="name" label="Full name" required>
            <input
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              id="name"
              name="name"
              onChange={updateField}
              placeholder="Alex Morgan"
              required
              type="text"
              value={form.name}
            />
          </Field>

          <Field error={errors.email} id="email" label="Email" required>
            <input
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              id="email"
              name="email"
              onChange={updateField}
              placeholder="alex@example.com"
              required
              type="email"
              value={form.email}
            />
          </Field>

          <Field error={errors.date} id="date" label="Reservation date" required>
            <input
              aria-describedby={errors.date ? 'date-error' : undefined}
              aria-invalid={Boolean(errors.date)}
              id="date"
              min={minDate}
              name="date"
              onChange={updateField}
              required
              type="date"
              value={form.date}
            />
          </Field>

          <Field error={errors.time} id="time" label="Reservation time" required>
            <select
              aria-describedby={errors.time ? 'time-error' : undefined}
              aria-invalid={Boolean(errors.time) || !selectedTimeIsAvailable}
              id="time"
              name="time"
              onChange={updateField}
              required
              value={form.time}
            >
              <option value="">Select a time</option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </Field>

          <Field error={errors.guests} id="guests" label="Number of guests" required>
            <input
              aria-describedby={errors.guests ? 'guests-error' : 'guest-help'}
              aria-invalid={Boolean(errors.guests)}
              id="guests"
              max="10"
              min="1"
              name="guests"
              onChange={updateField}
              required
              type="number"
              value={form.guests}
            />
            <small id="guest-help">Choose between 1 and 10 guests.</small>
          </Field>

          <Field id="occasion" label="Occasion">
            <select id="occasion" name="occasion" onChange={updateField} value={form.occasion}>
              {occasions.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset className="radio-group">
          <legend>Seating preference</legend>
          <label>
            <input
              checked={form.seating === 'Indoor'}
              name="seating"
              onChange={updateField}
              type="radio"
              value="Indoor"
            />
            Indoor
          </label>
          <label>
            <input
              checked={form.seating === 'Patio'}
              name="seating"
              onChange={updateField}
              type="radio"
              value="Patio"
            />
            Patio
          </label>
        </fieldset>

        {submitError && (
          <p className="form-error global-error" role="alert">
            {submitError}
          </p>
        )}

        <button className="primary-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Submitting...' : 'Reserve table'}
        </button>
      </form>
    </section>
  );
}

function Field({ children, error, id, label, required = false }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p className="form-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function validateReservation(form, availableTimes, minDate) {
  const errors = {};
  const guestCount = Number(form.guests);

  if (!form.name.trim()) {
    errors.name = 'Enter the name for the reservation.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!form.date) {
    errors.date = 'Choose a reservation date.';
  } else if (form.date < minDate) {
    errors.date = 'Choose today or a future date.';
  }

  if (!form.time) {
    errors.time = 'Choose an available reservation time.';
  } else if (!availableTimes.includes(form.time)) {
    errors.time = 'That time is no longer available.';
  }

  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
    errors.guests = 'Choose a party size from 1 to 10.';
  }

  return errors;
}

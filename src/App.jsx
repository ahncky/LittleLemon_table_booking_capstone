import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import BookingForm from './components/BookingForm.jsx';
import BookingConfirmation from './components/BookingConfirmation.jsx';
import Footer from './components/Footer.jsx';
import { fetchAvailableTimes, submitReservation } from './utils/bookingApi.js';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  const today = useMemo(getToday, []);
  const [selectedDate, setSelectedDate] = useState(today);
  const [availableTimes, setAvailableTimes] = useState(() => fetchAvailableTimes(today));
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  function handleDateChange(nextDate) {
    setSelectedDate(nextDate);
    setAvailableTimes(fetchAvailableTimes(nextDate));
  }

  async function handleSubmit(formData) {
    const accepted = await submitReservation(formData);

    if (!accepted) {
      return false;
    }

    setConfirmedBooking(formData);
    return true;
  }

  function startAnotherBooking() {
    setConfirmedBooking(null);
    setSelectedDate(today);
    setAvailableTimes(fetchAvailableTimes(today));
  }

  return (
    <div className="app-shell">
      <Header />
      <main id="main-content">
        <Hero />
        {confirmedBooking ? (
          <BookingConfirmation booking={confirmedBooking} onReset={startAnotherBooking} />
        ) : (
          <BookingForm
            availableTimes={availableTimes}
            minDate={today}
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            onSubmit={handleSubmit}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

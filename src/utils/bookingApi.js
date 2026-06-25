const baseTimes = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

function hashDate(date) {
  return [...date].reduce((total, char) => total + char.charCodeAt(0), 0);
}

export function fetchAvailableTimes(date) {
  const seed = hashDate(date);
  return baseTimes.filter((_, index) => (index + seed) % 3 !== 0);
}

export async function submitReservation(formData) {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return Boolean(formData.name && formData.email && formData.date && formData.time);
}

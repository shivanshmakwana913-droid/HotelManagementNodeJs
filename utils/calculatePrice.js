const msPerDay = 24 * 60 * 60 * 1000;

function nightsBetween(checkIn, checkOut) {
  const dStart = new Date(checkIn);
  const dEnd = new Date(checkOut);

  // Set checks to midnight to get precise calendar day difference
  dStart.setHours(0, 0, 0, 0);
  dEnd.setHours(0, 0, 0, 0);

  const diff = dEnd - dStart;
  return Math.round(diff / msPerDay);
}

function calculatePrice(pricePerNight, checkIn, checkOut) {
  const nights = nightsBetween(checkIn, checkOut);
  return pricePerNight * nights;
}

module.exports = { nightsBetween, calculatePrice };
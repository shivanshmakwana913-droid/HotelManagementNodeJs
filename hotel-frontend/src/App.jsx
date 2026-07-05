import React from 'react';
import './App.css';

function App() {
  return (
    <div className="hotel-container">
      {/* Header Section */}
      <header className="header">
        <h1>Hotel Dev Shree</h1>
        <p>Luxury & Comfort in the Heart of Unhel</p>
      </header>

      {/* Automatic Premium Photos */}
      <section className="gallery">
        <div className="image-card">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Dev Shree Resort" />
          <p>Beautiful Resort</p>
        </div>
        <div className="image-card">
          <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80" alt="Premium Room" />
          <p>Premium Rooms</p>
        </div>
      </section>

      {/* Main Content Area (Hum yaha baad me bookings aur rooms dikhayenge) */}
      <section className="main-content">
        <h2>Welcome to Our Hotel</h2>
        <p>Experience the best hospitality, clean rooms, and peaceful environment. System backend is connected and ready for live bookings!</p>
      </section>

      {/* Footer / Contact Details */}
      <footer className="footer">
        <h3>Contact & Details</h3>
        <p>📍 Location: Unhel, Madhya Pradesh</p>
        <p>👤 Owners: Dilip Makwana & Shivansh Makwana</p>
        <p>📞 Contact: 9300097738 | 8817234913</p>
        <p>✉️ Email: shivanshmakwana@913gmail.com</p>
      </footer>
    </div>
  );
}

export default App;
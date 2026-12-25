function Home({ onNavigate, onNotify }) {
  return (
    <section className="home">
      <div className="hero">
        <h1 className="hero-title">MediBook</h1>
        <p className="hero-tagline">
          Find trusted doctors, book appointments in seconds, and manage your
          care — all in one place.
        </p>
        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() => onNavigate('appointments')}
          >
            Book an Appointment
          </button>
          <button
            className="btn-secondary"
            onClick={() => onNavigate('signup')}
          >
            Get Started
          </button>
        </div>
      </div>
      <div className="features">
        <div className="feature">
          <h3>Search Doctors</h3>
          <p>Browse our network of verified physicians by specialty.</p>
        </div>
        <div className="feature">
          <h3>Instant Booking</h3>
          <p>Schedule and manage your appointments with ease.</p>
        </div>
        <div className="feature">
          <h3>Leave Reviews</h3>
          <p>Share your experience to help other patients.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;

import { useState } from 'react';

function AppointmentForm({ doctor, onNotify }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [datetime, setDatetime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onNotify(
      'Appointment booked with ' + (doctor ? doctor.name : 'doctor') + '!'
    );
  };

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h3>
        Book with {doctor ? doctor.name : 'Doctor'}
      </h3>
      <label htmlFor="appt-name">Name</label>
      <input
        id="appt-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="appt-phone">Phone Number</label>
      <input
        id="appt-phone"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <label htmlFor="appt-datetime">Date and Time</label>
      <input
        id="appt-datetime"
        type="datetime-local"
        value={datetime}
        onChange={(e) => setDatetime(e.target.value)}
        required
      />

      <button type="submit" className="btn-primary">
        Confirm Appointment
      </button>
    </form>
  );
}

export default AppointmentForm;

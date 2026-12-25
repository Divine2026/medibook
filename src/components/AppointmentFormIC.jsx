import { useState } from 'react';

function AppointmentFormIC({ onNotify }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onNotify('Your contact details were saved.');
  };

  // AppointmentFormIC includes ONLY the Name and Phone Number fields.
  return (
    <form className="appointment-form-ic" onSubmit={handleSubmit}>
      <h3>Quick Booking</h3>
      <label htmlFor="ic-name">Name</label>
      <input
        id="ic-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="ic-phone">Phone Number</label>
      <input
        id="ic-phone"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <button type="submit" className="btn-primary">
        Request Appointment
      </button>
    </form>
  );
}

export default AppointmentFormIC;

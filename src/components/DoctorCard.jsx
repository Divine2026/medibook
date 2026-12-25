import { useState } from 'react';

function DoctorCard({ doctor, appointment, onNotify }) {
  const [cancelled, setCancelled] = useState(false);

  // Cancel appointment logic: remove the appointment and mark it cancelled.
  const handleCancelAppointment = () => {
    setCancelled(true);
    onNotify(
      'Your appointment with ' + (doctor ? doctor.name : 'doctor') + ' was cancelled.'
    );
  };

  return (
    <div className={'doctor-card' + (cancelled ? ' cancelled' : '')}>
      <h3>{doctor ? doctor.name : 'Doctor'}</h3>
      <div className="doctor-card-specialty">
        {doctor ? doctor.specialty : ''}
      </div>
      {appointment && !cancelled ? (
        <>
          <div className="appointment-details">
            <div>
              <strong>Appointment</strong>
              <div>{appointment.datetime}</div>
            </div>
          </div>
          <button
            className="btn-secondary btn-cancel"
            onClick={handleCancelAppointment}
          >
            Cancel Appointment
          </button>
        </>
      ) : (
        <div className="cancelled-note">
          {cancelled
            ? 'Appointment cancelled.'
            : 'No appointment scheduled.'}
        </div>
      )}
    </div>
  );
}

export default DoctorCard;

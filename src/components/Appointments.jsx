import { useState } from 'react';
import FindDoctorSearch from './FindDoctorSearch';
import AppointmentForm from './AppointmentForm';
import GiveReviews from './GiveReviews';

function Appointments({ onNotify }) {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <section className="appointments">
      <h2>Appointments</h2>
      <div className="appointments-grid">
        <FindDoctorSearch onDoctorSelect={setSelectedDoctor} />
        <div className="appointments-side">
          {selectedDoctor ? (
            <AppointmentForm
              doctor={selectedDoctor}
              onNotify={onNotify}
            />
          ) : (
            <div className="empty-state">
              Select a doctor to book an appointment.
            </div>
          )}
          <GiveReviews onNotify={onNotify} />
        </div>
      </div>
    </section>
  );
}

export default Appointments;

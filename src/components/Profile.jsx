import ProfileCard from './ProfileCard';
import DoctorCard from './DoctorCard';
import AppointmentFormIC from './AppointmentFormIC';

function Profile({ user, onNotify }) {
  return (
    <section className="profile">
      <h2>My Profile</h2>
      <div className="profile-layout">
        <ProfileCard user={user} onNotify={onNotify} />
        <div className="profile-appointments">
          <h3>My Appointments</h3>
          <DoctorCard
            doctor={{ name: 'Dr. Alice Chen', specialty: 'Cardiology' }}
            appointment={{ datetime: '2026-12-30 10:30' }}
            onNotify={onNotify}
          />
          <AppointmentFormIC onNotify={onNotify} />
        </div>
      </div>
    </section>
  );
}

export default Profile;

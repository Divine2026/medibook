import { useState } from 'react';

const DOCTORS = [
  { id: 1, name: 'Dr. Alice Chen', specialty: 'Cardiology' },
  { id: 2, name: 'Dr. Robert Patel', specialty: 'Dermatology' },
  { id: 3, name: 'Dr. Maria Gomez', specialty: 'Pediatrics' },
  { id: 4, name: 'Dr. James Lee', specialty: 'Neurology' },
  { id: 5, name: 'Dr. Sofia Rossi', specialty: 'Orthopedics' },
  { id: 6, name: 'Dr. Ahmed Khan', specialty: 'General Practice' },
];

function FindDoctorSearch({ onDoctorSelect }) {
  const [query, setQuery] = useState('');

  const filtered = DOCTORS.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.specialty.toLowerCase().includes(query.toLowerCase())
  );

  // Doctor search functionality: filter the doctor list by the search term.
  const handleSearch = (e) => {
    e.preventDefault();
    // onSearch is handled live via onChange; this keeps the form semantic.
  };

  return (
    <div className="find-doctor-search">
      <h3>Find a Doctor</h3>
      <form onSubmit={handleSearch} className="doctor-search-form">
        <input
          type="text"
          placeholder="Search by doctor name or specialty"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn-secondary">
          Search
        </button>
      </form>
      <ul className="doctor-results">
        {filtered.map((d) => (
          <li key={d.id}>
            <div className="doctor-row">
              <div>
                <strong>{d.name}</strong>
                <div className="doctor-specialty">{d.specialty}</div>
              </div>
              <button
                className="btn-primary"
                onClick={() => onDoctorSelect && onDoctorSelect(d)}
              >
                Book
              </button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="no-results">No doctors match your search.</li>
        )}
      </ul>
    </div>
  );
}

export default FindDoctorSearch;

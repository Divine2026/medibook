import { useState } from 'react';

function Sign_Up({ onNotify }) {
  const [role, setRole] = useState('patient');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Invoke the registration API to register a new user.
      const response = await fetch('https://api.medibook.example/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, name, email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        onNotify('Account created! You can now log in.');
      } else {
        onNotify(data.message || 'Registration failed.', 'error');
      }
    } catch (err) {
      onNotify('Could not reach the registration service.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-section">
      <h2>Create your account</h2>
      <form className="sign-up-form" onSubmit={handleSignUp}>
        <label htmlFor="role">Role</label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Choose a password"
          required
        />

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Registering...' : 'Sign Up'}
        </button>
      </form>
    </section>
  );
}

export default Sign_Up;

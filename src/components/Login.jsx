import { useState } from 'react';

function Login({ onNotify, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Invoke the login authentication API to authenticate the user.
      const response = await fetch('https://api.medibook.example/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        onLogin({
          name: data.name || email.split('@')[0],
          email: email,
        });
      } else {
        onNotify(data.message || 'Login failed. Check your credentials.', 'error');
      }
    } catch (err) {
      onNotify('Could not reach the authentication service.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-section">
      <h2>Log in to MediBook</h2>
      <form className="login-form" onSubmit={handleLogin}>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          required
        />

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </section>
  );
}

export default Login;

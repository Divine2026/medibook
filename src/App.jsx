import { useState } from 'react';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import Home from './components/Home';
import Appointments from './components/Appointments';
import Sign_Up from './components/Sign_Up';
import Login from './components/Login';
import Profile from './components/Profile';

function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState(null);

  const notify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogin = (u) => {
    setUser(u);
    setView('home');
    notify('Welcome back, ' + u.name + '!');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
    notify('You have been logged out.', 'info');
  };

  const renderView = () => {
    switch (view) {
      case 'appointments':
        return <Appointments onNotify={notify} />;
      case 'signup':
        return <Sign_Up onNotify={notify} />;
      case 'login':
        return <Login onNotify={notify} onLogin={handleLogin} />;
      case 'profile':
        return <Profile user={user} onNotify={notify} />;
      default:
        return <Home onNavigate={setView} onNotify={notify} />;
    }
  };

  return (
    <div className="app">
      <Navbar
        user={user}
        onNavigate={setView}
        onLogout={handleLogout}
      />
      <Notification notification={notification} />
      <main className="main-content">{renderView()}</main>
    </div>
  );
}

export default App;

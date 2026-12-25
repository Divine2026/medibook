import { useState } from 'react';

function ProfileCard({ user, onNotify }) {
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [editing, setEditing] = useState(false);

  const startEdit = () => setEditing(true);

  const saveEdit = (e) => {
    e.preventDefault();
    setEditing(false);
    onNotify('Profile updated.');
  };

  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="profile-avatar">{name ? name[0] : '?'}</div>
        <div>
          <h2 className="profile-name">{name}</h2>
          <div className="profile-email">{email}</div>
        </div>
      </div>

      {editing ? (
        <form className="profile-edit-form" onSubmit={saveEdit}>
          <label htmlFor="edit-name">Name</label>
          <input
            id="edit-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="edit-email">Email</label>
          <input
            id="edit-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="profile-edit-actions">
            <button type="submit" className="btn-primary">
              Save
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button className="btn-secondary" onClick={startEdit}>
          Edit Profile
        </button>
      )}
    </div>
  );
}

export default ProfileCard;

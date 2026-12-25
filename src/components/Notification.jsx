function Notification({ notification }) {
  if (!notification) return null;
  return (
    <div className={'notification notification-' + notification.type}>
      <span className="notification-message">{notification.message}</span>
    </div>
  );
}

export default Notification;

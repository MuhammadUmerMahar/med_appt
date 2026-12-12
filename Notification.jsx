import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = "info") => {
    setNotification({ id: Date.now(), message, type });
  }, []);

  const dismissNotification = useCallback(() => setNotification(null), []);

  useEffect(() => {
    if (!notification) return undefined;
    const timeoutId = window.setTimeout(() => setNotification(null), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [notification]);

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <Notification notification={notification} onClose={dismissNotification} />
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used inside NotificationProvider");
  }
  return context;
}

export default function Notification({ notification, onClose }) {
  if (!notification) return null;

  return (
    <div
      className={`app-notification app-notification--${notification.type}`}
      role="status"
      aria-live="polite"
    >
      <span>{notification.message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification">
        ×
      </button>
    </div>
  );
}

import styles from "./Notification.module.css";

type NotificationProps = {
  message: string;
  type?: "success" | "error" | "warning" | "info";
  onClose?: () => void;
};

export default function Notification({
  message,
  type = "info",
  onClose,
}: NotificationProps) {
  return (
    <div
      className={`${styles.notification} ${styles[type]}`}
      role={type === "error" ? "alert" : "status"}
    >
      <p>{message}</p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className={styles.close}
          aria-label="Close notification"
        >
          ×
        </button>
      )}
    </div>
  );
}
import styles from "./Loader.module.css";

type LoaderProps = {
  message?: string;
  size?: "small" | "medium" | "large";
};

export default function Loader({
  message = "Loading...",
  size = "medium",
}: LoaderProps) {
  return (
    <div className={styles.container} role="status">
      <div className={`${styles.spinner} ${styles[size]}`} />
      <p className={styles.message}>{message}</p>
    </div>
  );
}
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  title?: string;
  description?: string;
};

export default function Card({
  children,
  title,
  description,
  className = "",
  ...props
}: CardProps) {
  return (
    <div className={`${styles.card} ${className}`} {...props}>
      {title && <h2 className={styles.title}>{title}</h2>}

      {description && (
        <p className={styles.description}>{description}</p>
      )}

      <div className={styles.content}>{children}</div>
    </div>
  );
}
import type { FormHTMLAttributes, ReactNode } from "react";
import styles from "./Form.module.css";

type FormProps = FormHTMLAttributes<HTMLFormElement> & {
  title?: string;
  description?: string;
  children: ReactNode;
};

export default function Form({
  title,
  description,
  children,
  className = "",
  ...props
}: FormProps) {
  return (
    <form
      className={`${styles.form} ${className}`}
      {...props}
    >
      {title && <h2 className={styles.title}>{title}</h2>}

      {description && (
        <p className={styles.description}>{description}</p>
      )}

      <div className={styles.content}>{children}</div>
    </form>
  );
}
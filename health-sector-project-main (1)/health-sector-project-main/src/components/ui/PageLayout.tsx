import type { ReactNode } from "react";
import styles from "./PageLayout.module.css";

type PageLayoutProps = {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
};

export default function PageLayout({
  children,
  className = "",
  narrow = false,
}: PageLayoutProps) {
  return (
    <div
      className={`${styles.container} ${
        narrow ? styles.narrow : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
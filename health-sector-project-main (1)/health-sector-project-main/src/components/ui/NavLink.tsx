import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./NavLink.module.css";

type NavLinkProps = ComponentProps<typeof Link> & {
  active?: boolean;
};

export default function NavLink({
  children,
  active = false,
  className = "",
  ...props
}: NavLinkProps) {
  return (
    <Link
      {...props}
      aria-current={active ? "page" : undefined}
      className={`${styles.link} ${
        active ? styles.active : ""
      } ${className}`}
    >
      {children}
    </Link>
  );
}
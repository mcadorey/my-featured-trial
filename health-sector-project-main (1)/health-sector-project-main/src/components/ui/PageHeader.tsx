import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title: string;
  description?: string;
  breadcrumb?: string;
};

export default function PageHeader({
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <div className={styles.header}>
      {breadcrumb && (
        <p className={styles.breadcrumb}>{breadcrumb}</p>
      )}

      <h1 className={styles.title}>{title}</h1>

      {description && (
        <p className={styles.description}>{description}</p>
      )}
    </div>
  );
}
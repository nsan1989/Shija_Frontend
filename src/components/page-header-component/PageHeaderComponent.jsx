import styles from "./page-header.module.css";

export default function PageHeaderComponent({ title, subtitle, align = "center" }) {
  return (
    <div
      className={`${styles.headerWrapperStyle} ${
        align === "start" ? styles.headerAlignStart : ""
      }`}
    >
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

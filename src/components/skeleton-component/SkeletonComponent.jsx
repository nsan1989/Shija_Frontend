import styles from "./skeleton.module.css";

const variants = {
  text: { width: "100%", height: "1rem" },
  rect: { width: "100%", height: "8rem" },
  rounded: { width: "100%", height: "8rem" },
  circle: { width: "3rem", height: "3rem" },
};

export default function SkeletonComponent({
  variant = "text",
  width,
  height,
  count = 1,
  gap = "0.5rem",
  className = "",
  style,
}) {
  const shape = variants[variant] ? variant : "rect";
  const skeletonStyle = {
    ...variants[shape],
    ...(shape === "rounded" && { borderRadius: "0.75rem" }),
    ...(shape === "circle" && { borderRadius: "50%" }),
    width: width ?? variants[shape].width,
    height: height ?? variants[shape].height,
    ...style,
  };
  const itemCount = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1;

  return (
    <span className={styles.group} style={{ gap }} aria-hidden="true">
      {Array.from({ length: itemCount }, (_, index) => (
        <span
          key={index}
          className={`${styles.skeleton} ${styles[shape]} ${className}`.trim()}
          style={skeletonStyle}
        />
      ))}
    </span>
  );
}
import styles from "./SortIcon.module.css";

export function SortIcon({ order }) {
  return (
    <span className={styles.wrap}>
      <svg
        className={`${styles.chevron} ${order === "asc" ? styles.active : ""}`}
        width="8"
        height="5"
        viewBox="0 0 8 5"
        fill="none"
      >
        <path
          d="M1 4L4 1L7 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className={`${styles.chevron} ${order === "desc" ? styles.active : ""}`}
        width="8"
        height="5"
        viewBox="0 0 8 5"
        fill="none"
      >
        <path
          d="M1 1L4 4L7 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

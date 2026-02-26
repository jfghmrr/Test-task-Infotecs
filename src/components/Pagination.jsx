import { buildPageList } from "../utils/getValue";
import styles from "./Pagination.module.css";

export function Pagination({ page, totalPages, onPageChange }) {
  const pages = buildPageList(page, totalPages);

  return (
    <div className={styles.root}>
      <button className={styles.btn} disabled={page <= 1} onClick={() => onPageChange(1)}>
        «
      </button>
      <button className={styles.btn} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        ‹
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`ellipsis-${i}`} className={styles.ellipsis}>
            …
          </span>
        ) : (
          <button
            key={p}
            className={`${styles.btn} ${p === page ? styles.active : ""}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        )
      )}

      <button
        className={styles.btn}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        ›
      </button>
      <button
        className={styles.btn}
        disabled={page >= totalPages}
        onClick={() => onPageChange(totalPages)}
      >
        »
      </button>
    </div>
  );
}

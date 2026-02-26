import { COLUMNS } from "../constants";
import styles from "./LoadingSkeleton.module.css";

export function LoadingSkeleton({ rows = 9 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className={styles.row}>
          {COLUMNS.map((col) => (
            <td key={col.key} className={styles.cell}>
              <span className={styles.block} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

import { COLUMNS, GENDER_MAP } from "../constants";
import styles from "./FilterRow.module.css";

export function FilterRow({ filters, onFilterChange, colWidths }) {
  return (
    <tr>
      {COLUMNS.map((col, i) => (
        <th key={col.key} className={styles.cell} style={{ width: colWidths[i] }}>
          {col.filterable && col.key === "gender" ? (
            <select
              className={styles.select}
              value={filters[col.key] ?? ""}
              onChange={(e) => onFilterChange(col.key, e.target.value)}
            >
              <option value="">Все</option>
              {Object.entries(GENDER_MAP).map(([val, label]) => (
                <option key={val} value={label}>
                  {label}
                </option>
              ))}
            </select>
          ) : col.filterable ? (
            <input
              className={styles.input}
              placeholder="Фильтр..."
              value={filters[col.key] ?? ""}
              onChange={(e) => onFilterChange(col.key, e.target.value)}
            />
          ) : null}
        </th>
      ))}
    </tr>
  );
}

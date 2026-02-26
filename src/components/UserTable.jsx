import { COLUMNS, GENDER_MAP } from "../constants";
import { getValue } from "../utils/getValue";
import { ResizeHandle } from "./ResizeHandle";
import { SortIcon } from "./SortIcon";
import { FilterRow } from "./FilterRow";
import { LoadingSkeleton } from "./LoadingSkeleton";
import styles from "./UserTable.module.css";

export function UserTable({
  users,
  loading,
  sortField,
  sortOrder,
  filters,
  colWidths,
  onSort,
  onFilterChange,
  onResize,
  onRowClick,
}) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <colgroup>
          {colWidths.map((w, i) => (
            <col key={i} style={{ width: w, minWidth: 50 }} />
          ))}
        </colgroup>

        <thead>
          <tr>
            {COLUMNS.map((col, i) => (
              <th
                key={col.key}
                className={`${styles.th} ${sortField === col.key ? styles.thActive : ""}`}
                style={{ width: colWidths[i], cursor: col.sortable ? "pointer" : "default" }}
                onClick={() => col.sortable && onSort(col.key)}
              >
                <span className={styles.thContent}>
                  {col.label}
                  {col.sortable && <SortIcon order={sortField === col.key ? sortOrder : null} />}
                </span>
                <ResizeHandle onResize={(delta) => onResize(i, delta)} />
              </th>
            ))}
          </tr>

          <FilterRow filters={filters} onFilterChange={onFilterChange} colWidths={colWidths} />
        </thead>

        <tbody>
          {loading ? (
            <LoadingSkeleton rows={9} />
          ) : users.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className={styles.empty}>
                Записей не найдено
              </td>
            </tr>
          ) : (
            users.map((user, idx) => (
              <tr
                key={user.id}
                className={`${styles.tr} ${idx % 2 === 1 ? styles.trAlt : ""}`}
                onClick={() => onRowClick(user)}
              >
                {COLUMNS.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {col.key === "gender"
                      ? (GENDER_MAP[getValue(user, col.key)] ?? getValue(user, col.key))
                      : getValue(user, col.key)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

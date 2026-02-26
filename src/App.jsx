import { useState, useCallback, useMemo } from "react";
import { COLUMNS, GENDER_MAP, PAGE_SIZE_OPTIONS } from "./constants";
import { getValue, nextSortOrder } from "./utils/getValue";
import { useUsers } from "./hooks/useUsers";
import { useDebounce } from "./hooks/useDebounce";
import { UserTable } from "./components/UserTable";
import { Pagination } from "./components/Pagination";
import { Modal } from "./components/Modal";
import styles from "./App.module.css";

export default function App() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [filters, setFilters] = useState({});
  const [colWidths, setColWidths] = useState(COLUMNS.map((c) => c.defaultWidth));
  const [selectedUser, setSelectedUser] = useState(null);

  const { users: allUsers, loading, error, retry } = useUsers();
  const debouncedFilters = useDebounce(filters, 300);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) =>
      COLUMNS.every((col) => {
        const filterVal = (debouncedFilters[col.key] ?? "").toLowerCase().trim();
        if (!filterVal) return true;
        let cellVal = getValue(user, col.key);
        if (col.key === "gender") cellVal = GENDER_MAP[cellVal] ?? cellVal;
        return String(cellVal).toLowerCase().includes(filterVal);
      })
    );
  }, [allUsers, debouncedFilters]);

  const sortedUsers = useMemo(() => {
    if (!sortField || !sortOrder) return filteredUsers;
    return [...filteredUsers].sort((a, b) => {
      let aVal = getValue(a, sortField);
      let bVal = getValue(b, sortField);
      if (sortField === "gender") {
        aVal = GENDER_MAP[aVal] ?? aVal;
        bVal = GENDER_MAP[bVal] ?? bVal;
      }
      const cmp =
        typeof aVal === "number" ? aVal - bVal : String(aVal).localeCompare(String(bVal), "ru");
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [filteredUsers, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize));

  const pageUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedUsers.slice(start, start + pageSize);
  }, [sortedUsers, page, pageSize]);

  const handleSort = (key) => {
    if (sortField === key) {
      const next = nextSortOrder(sortOrder);
      setSortOrder(next);
      if (!next) setSortField(null);
    } else {
      setSortField(key);
      setSortOrder("asc");
    }
    setPage(1);
  };

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  const handleResize = useCallback((colIndex, delta) => {
    setColWidths((prev) => {
      const next = [...prev];
      next[colIndex] = Math.max(50, next[colIndex] + delta);
      return next;
    });
  }, []);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>TEST TASK</span>
          <span className={styles.subtitle}>
            dummyjson.com
            {!loading && allUsers.length > 0 && (
              <>
                {" · "}
                {filteredUsers.length !== allUsers.length
                  ? `${filteredUsers.length} из ${allUsers.length}`
                  : `${allUsers.length}`}{" "}
                записей
              </>
            )}
          </span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.controls}>
          <div className={styles.pageSizeGroup}>
            <span className={styles.label}>На странице:</span>
            {PAGE_SIZE_OPTIONS.map((n) => (
              <button
                key={n}
                className={`${styles.pageSizeBtn} ${pageSize === n ? styles.pageSizeBtnActive : ""}`}
                onClick={() => {
                  setPageSize(n);
                  setPage(1);
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <span className={styles.label}>
            Стр. {page} / {totalPages}
          </span>
        </div>

        {error && (
          <div className={styles.errorBanner}>
            <span>Ошибка загрузки: {error}</span>
            <button className={styles.retryBtn} onClick={retry}>
              Повторить
            </button>
          </div>
        )}

        <UserTable
          users={pageUsers}
          loading={loading}
          sortField={sortField}
          sortOrder={sortOrder}
          filters={filters}
          colWidths={colWidths}
          onSort={handleSort}
          onFilterChange={handleFilterChange}
          onResize={handleResize}
          onRowClick={setSelectedUser}
        />

        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </main>

      {selectedUser && <Modal user={selectedUser} onClose={() => setSelectedUser(null)} />}
    </div>
  );
}

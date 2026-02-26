import { useState, useEffect } from "react";
import { API_BASE, API_SELECT_FIELDS } from "../constants";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_BASE}/users?limit=100&skip=0&select=${API_SELECT_FIELDS}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const { users: firstBatch, total } = await res.json();
        let allUsers = firstBatch;

        if (total > 100) {
          const requests = [];
          for (let skip = 100; skip < total; skip += 100) {
            requests.push(
              fetch(`${API_BASE}/users?limit=100&skip=${skip}&select=${API_SELECT_FIELDS}`)
                .then((r) => r.json())
                .then((d) => d.users)
            );
          }
          const chunks = await Promise.all(requests);
          allUsers = [...firstBatch, ...chunks.flat()];
        }

        if (!cancelled) {
          setUsers(allUsers);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const retry = () => setRetryCount((c) => c + 1);
  return { users, loading, error, retry };
}

import { useEffect } from "react";
import styles from "./Modal.module.css";

export function Modal({ user, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!user) return null;

  const addr = user.address ?? {};
  const addressStr = [addr.address, addr.city, addr.state, addr.postalCode, addr.country]
    .filter(Boolean)
    .join(", ");

  const fullName = [user.firstName, user.maidenName, user.lastName].filter(Boolean).join(" ");

  const rows = [
    ["ФИО", fullName],
    ["Возраст", user.age ? `${user.age} лет` : "—"],
    ["Адрес", addressStr || "—"],
    ["Рост", user.height ? `${user.height} см` : "—"],
    ["Вес", user.weight ? `${user.weight} кг` : "—"],
    ["Телефон", user.phone || "—"],
    ["Email", user.email || "—"],
  ];

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Закрыть">
          ✕
        </button>

        <div className={styles.body}>
          <div className={styles.avatarWrap}>
            {user.image ? (
              <img src={user.image} alt={`Аватар ${user.firstName}`} className={styles.avatar} />
            ) : (
              <div className={styles.avatarFallback}>{user.firstName?.[0]}</div>
            )}
          </div>

          <div className={styles.info}>
            <h2 className={styles.name}>
              {user.firstName} {user.lastName}
            </h2>

            {rows.map(([label, value]) => (
              <div key={label} className={styles.row}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

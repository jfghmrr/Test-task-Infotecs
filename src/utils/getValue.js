export function getValue(user, key) {
  if (key === "country") return user.address?.country ?? "";
  if (key === "city") return user.address?.city ?? "";
  return user[key] ?? "";
}

export function nextSortOrder(current) {
  if (current === null) return "asc";
  if (current === "asc") return "desc";
  return null;
}

export function buildPageList(current, total) {
  const pages = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - current) <= 2) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

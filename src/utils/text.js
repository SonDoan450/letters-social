export const TAG_RE = /#[\p{L}\p{N}_]+/gu;

export const extractTags = text => (text.match(TAG_RE) ?? []).map(t => t.toLowerCase());

export function topTags(posts, limit = 5) {
  const counts = {};
  posts.forEach(p => new Set(extractTags(p.content)).forEach(t => { counts[t] = (counts[t] ?? 0) + 1; }));
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit);
}

// Bo dau tieng Viet + chu thuong: "Sơn", "SON", "son" deu khop nhau.
export const normalizeText = s =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

export function searchPeople(names, query) {
  const q = normalizeText(query.trim());
  return q ? names.filter(n => normalizeText(n).includes(q)) : [];
}

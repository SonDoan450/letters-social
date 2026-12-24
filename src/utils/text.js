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

// Tach noi dung bai viet thanh cac manh: chu thuong / #hashtag / duong dan http(s).
// urls=false: khong bien link thanh lien ket (dung khi noi dung bi cat ngan "Xem them").
export function tokenize(text, { urls = true } = {}) {
  const tokens = [];
  const re = /(#[\p{L}\p{N}_]+)|(https?:\/\/[^\s<>"']+)/gu;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) tokens.push({ type: "text", value: text.slice(last, m.index) });
    if (m[1]) {
      tokens.push({ type: "tag", value: m[1] });
    } else {
      const trail = m[2].match(/[.,;:!?)]+$/)?.[0] ?? "";
      const url = trail ? m[2].slice(0, -trail.length) : m[2];
      tokens.push({ type: urls ? "url" : "text", value: url });
      if (trail) tokens.push({ type: "text", value: trail });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) tokens.push({ type: "text", value: text.slice(last) });
  return tokens;
}

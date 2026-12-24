// Bai moi co id = Date.now() nen tinh duoc "bao lau truoc"; bai mau giu gio co dinh.
export function timeLabel(post, now = Date.now()) {
  if (typeof post.id !== "number" || post.id < 1e12) return post.time;
  const s = Math.max(0, Math.floor((now - post.id) / 1000));
  if (s < 60) return "Vừa xong";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.floor(h / 24);
  return d < 7 ? `${d} ngày trước` : post.time;
}

// Thoi gian cu the, vi du "14:05 15/12/2026" (theo gio may nguoi dung).
export function formatFull(timestamp) {
  const d = new Date(timestamp);
  const p = n => String(n).padStart(2, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
}

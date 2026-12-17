import { normalizeText } from "./text";

// Loc bai viet theo tab (tat ca / dang theo doi / cua toi) va tu khoa tim kiem (khong phan biet dau).
export function filterPosts({ posts, tab, user, following, query }) {
  const q = normalizeText(query.trim());
  return posts.filter(p => {
    const inTab =
      tab === "mine" ? p.author === user :
      tab === "following" ? following.includes(p.author) :
      true;
    return inTab && normalizeText(p.content + " " + p.author).includes(q);
  });
}

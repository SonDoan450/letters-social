import { DEFAULT_TOPIC } from "../data/topics";
import { normalizeText } from "./text";

// Loc theo tab, chu de, "chi bai da thich" (cua tai khoan hien tai) va tu khoa (khong phan biet dau).
export function filterPosts({ posts, tab, user, following, query, topic = "Tất cả", likedOnly = false }) {
  const q = normalizeText(query.trim());
  return posts.filter(p => {
    const inTab =
      tab === "mine" ? p.author === user :
      tab === "following" ? following.includes(p.author) :
      true;
    const inTopic = topic === "Tất cả" || (p.topic ?? DEFAULT_TOPIC) === topic;
    const inLiked = !likedOnly || p.likedBy.includes(user);
    return inTab && inTopic && inLiked && normalizeText(p.content + " " + p.author).includes(q);
  });
}

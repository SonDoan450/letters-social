// JSONPlaceholder la API gia lap: GET tra du lieu mau, POST chi tra phan hoi mo phong (khong luu ben vung).
// Co the doi dia chi bang bien moi truong VITE_API_URL (vd. dat sai de thu tinh huong loi).
const API_URL = import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com/posts";

export const isApiPost = post => String(post.id).startsWith("api-");

export async function getPosts(signal) {
  let response;
  try {
    response = await fetch(API_URL + "?_limit=5", { signal });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error("Không tải được bài viết");
  }
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();
  // Anh xa du lieu API ve dung cau truc PostCard dang dung (author, topic, content, likedBy, comments...).
  return data.map(item => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    time: "Từ API",
    topic: "Công nghệ",
    content: item.body,
    likedBy: [],
    comments: []
  }));
}

export async function sendPost(post) {
  let response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Chi gui cac truong API demo chap nhan.
      body: JSON.stringify({ title: post.topic, body: post.content, userId: 1 })
    });
  } catch {
    throw new Error("Gửi bài viết thất bại");
  }
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json();
}

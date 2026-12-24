export const TOPICS = ["Học tập", "Công nghệ", "Chia sẻ"];
export const DEFAULT_TOPIC = "Chia sẻ";

// Bài cũ chưa có `topic` được coi là "Chia sẻ" để không bị mất khi lọc.
export const topicOf = post => (TOPICS.includes(post.topic) ? post.topic : DEFAULT_TOPIC);

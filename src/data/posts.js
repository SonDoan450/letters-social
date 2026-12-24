const fans = (n) => Array.from({ length: n }, (_, i) => `fan${i + 1}`);

export const initialPosts = [
  { id: 1, author: "Nguyễn Minh Anh", time: "08:30", topic: "Học tập", content: "Hôm nay bắt đầu học React!", likedBy: fans(4), comments: [] },
  { id: 2, author: "Trần Quốc Bảo", time: "09:15", topic: "Công nghệ", content: "Mình vừa tạo Component đầu tiên.", likedBy: fans(7), comments: [] },
  { id: 3, author: "Lê Hoài Nam", time: "10:00", topic: "Học tập", content: "Props giúp tái sử dụng giao diện.", likedBy: fans(2), comments: [] },
  {
    id: 4, author: "Phạm Thu Hà", time: "11:20", topic: "Công nghệ", likedBy: fans(9), comments: [],
    content: "State thay đổi, giao diện cập nhật. Mỗi lần gọi hàm set của useState, React so sánh kết quả mới với cũ rồi chỉ vẽ lại phần thật sự thay đổi, nên giao diện luôn khớp với dữ liệu mà bạn không cần thao tác DOM thủ công."
  },
  { id: 5, author: "Võ Gia Huy", time: "13:45", topic: "Chia sẻ", content: "Cùng xây dựng Letters Social Mini!", likedBy: fans(3), comments: [] }
];

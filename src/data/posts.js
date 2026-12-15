const fans = (n) => Array.from({ length: n }, (_, i) => `fan${i + 1}`);

export const initialPosts = [
  { id: 1, author: "Nguyễn Minh Anh", time: "08:30", content: "Hôm nay bắt đầu học React!", likedBy: fans(4), comments: [] },
  { id: 2, author: "Trần Quốc Bảo", time: "09:15", content: "Mình vừa tạo Component đầu tiên.", likedBy: fans(7), comments: [] },
  { id: 3, author: "Lê Hoài Nam", time: "10:00", content: "Props giúp tái sử dụng giao diện.", likedBy: fans(2), comments: [] },
  { id: 4, author: "Phạm Thu Hà", time: "11:20", content: "State thay đổi, giao diện cập nhật.", likedBy: fans(9), comments: [] },
  { id: 5, author: "Võ Gia Huy", time: "13:45", content: "Cùng xây dựng Letters Social Mini!", likedBy: fans(3), comments: [] }
];

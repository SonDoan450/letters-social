# Letters Social

Mạng xã hội mini xây dựng bằng React + Vite (môn Ứng dụng Web).

## Chạy dự án
```
npm install
npm run dev     # chạy thử
npm test        # kiểm thử reducer
npm run build   # đóng gói
```

## Tính năng
Đăng ký / đăng nhập bằng tên + mật khẩu (băm PBKDF2, lưu cục bộ trong trình duyệt), tùy chọn "Ghi nhớ đăng nhập" (nhớ tên tài khoản, không lưu mật khẩu), đăng bài, thích/bỏ thích (mỗi tài khoản 1 lượt/bài), bình luận,
sửa/xóa bài, đăng ảnh, hashtag, theo dõi người khác, thông báo, tìm kiếm, sắp xếp (Mới nhất/Nổi bật), trang hồ sơ `/u/:name`, lưu bài viết (🔖), trang bài viết riêng `/p/:id` + sao chép liên kết, giới thiệu cá nhân, danh sách người theo dõi, bình luận có thích / trả lời (lồng nhau) / sửa / xóa, chọn emoji, thông báo nhanh (toast), tìm kiếm người / bài viết / hashtag (không phân biệt dấu, trang `/search`), đổi ảnh đại diện, giao diện sáng/tối.

## Cấu trúc
- `src/state/` – `reducer.js` (logic thuần, có test) và `AppContext.jsx` (Context + lưu localStorage)
- `src/pages/` – FeedPage, ProfilePage, LoginPage (React Router)
- `src/components/` – Header, PostForm, PostCard, NewsFeed, Avatar, ...

## Lộ trình
1. ✅ Cấu trúc code: Router, Context + useReducer, test
2. ⏳ Backend Node.js/Express + CSDL, đăng ký/đăng nhập JWT
3. ⏳ Giao diện: chế độ tối, sửa bài, ảnh, thời gian tương đối

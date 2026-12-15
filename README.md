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
Đăng ký / đăng nhập bằng tên + mật khẩu (băm PBKDF2, lưu cục bộ trong trình duyệt), đăng bài, thích/bỏ thích (mỗi tài khoản 1 lượt/bài), bình luận,
xóa bài của mình, tìm kiếm, lọc "Bài của tôi", trang hồ sơ `/u/:name`.

## Cấu trúc
- `src/state/` – `reducer.js` (logic thuần, có test) và `AppContext.jsx` (Context + lưu localStorage)
- `src/pages/` – FeedPage, ProfilePage, LoginPage (React Router)
- `src/components/` – Header, PostForm, PostCard, NewsFeed, Avatar, ...

## Lộ trình
1. ✅ Cấu trúc code: Router, Context + useReducer, test
2. ⏳ Backend Node.js/Express + CSDL, đăng ký/đăng nhập JWT
3. ⏳ Giao diện: chế độ tối, sửa bài, ảnh, thời gian tương đối

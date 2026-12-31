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
sửa/xóa bài, đăng ảnh, hashtag, theo dõi người khác, thông báo, tìm kiếm, sắp xếp (Mới nhất/Nổi bật), trang hồ sơ `/u/:name`, lưu bài viết (🔖), trang bài viết riêng `/p/:id` + sao chép liên kết, giới thiệu cá nhân, danh sách người theo dõi, bình luận có thích / trả lời (lồng nhau) / sửa / xóa, chọn emoji, thông báo nhanh (toast), tìm kiếm người / bài viết / hashtag (không phân biệt dấu, trang `/search`), đổi ảnh đại diện, ẩn/hiện biểu mẫu đăng bài, xem thêm/thu gọn bài dài, lọc theo chủ đề và "chỉ xem bài đã thích", đếm bài đang hiển thị + xóa bộ lọc (Buổi 7), kết nối REST API JSONPlaceholder (GET tải bài, POST gửi bài, Loading/Error, tải lại không trùng bài), form góp ý ở Footer (Buổi 8), khảo sát (poll), xem ai đã thích, ghim bài lên hồ sơ, tự tạo liên kết, lưu bản nháp, tải thêm bài, đổi màu chủ đề 🎨, bản đồ Mapbox (chọn vị trí, tìm địa điểm, gắn vị trí vào bài đăng - Buổi 9), điều hướng nhiều trang bằng React Router với thanh menu NavLink (`/`, `/create`, `/map`, `/profile`, `/about`, `/help`) (Buổi 10), giao diện sáng/tối.

## Cấu trúc
- `src/state/` – `reducer.js` (logic thuần, có test) và `AppContext.jsx` (Context + lưu localStorage)
- `src/pages/` – FeedPage, ProfilePage, LoginPage (React Router)
- `src/components/` – Header, PostForm, PostCard, NewsFeed, Avatar, ...

## Lộ trình
1. ✅ Cấu trúc code: Router, Context + useReducer, test
2. ⏳ Backend Node.js/Express + CSDL, đăng ký/đăng nhập JWT
3. ⏳ Giao diện: chế độ tối, sửa bài, ảnh, thời gian tương đối

## Kết nối API (Buổi 8)
- `src/services/postService.js`: `getPosts` (GET `?_limit=5`, ánh xạ dữ liệu về cấu trúc PostCard) và `sendPost` (POST JSON).
- JSONPlaceholder chỉ **mô phỏng** POST, không lưu bền vững. Bài đăng mới còn sau khi tải lại trang là nhờ localStorage của trình duyệt, không phải nhờ API.
- Thử tình huống lỗi: tạo file `.env.local` với `VITE_API_URL=https://jsonplaceholder.typicode.com/postss` rồi chạy lại `npm run dev`.

## Bản đồ Mapbox (Buổi 9)
1. Cài thư viện (đã có trong `package.json`): `npm install`.
2. Lấy **Public Access Token** (bắt đầu bằng `pk.`) trong tài khoản Mapbox. **Không** dùng secret token (`sk.`) ở front-end.
3. Tạo file `.env.local` (cùng cấp `package.json`, đã được `.gitignore` bỏ qua), xem mẫu trong `.env.example`:
   ```
   VITE_MAPBOX_TOKEN=pk.DAN_TOKEN_PUBLIC_CUA_BAN
   ```
4. Khởi động lại `npm run dev`. Thiếu token thì khung bản đồ báo "Chưa cấu hình VITE_MAPBOX_TOKEN." và các chức năng khác vẫn chạy.
5. Khi deploy lên Vercel: vào **Settings → Environment Variables**, thêm `VITE_MAPBOX_TOKEN` rồi **Redeploy** (vì `.env.local` không được đẩy lên GitHub).
6. Public token vẫn lộ trong mã chạy ở trình trình duyệt, nên hãy giới hạn URL được phép dùng token trong trang quản lý Mapbox và theo dõi mức sử dụng.

## React Router (Buổi 10)
| URL | Trang | Cần đăng nhập |
| --- | --- | --- |
| `/` | Bảng tin (lọc, tìm kiếm, API) | Có |
| `/create` | Đăng bài mới (form, khảo sát, ảnh, vị trí) | Có |
| `/map` | Bản đồ Mapbox, chọn vị trí để gắn vào bài | Có |
| `/profile` | Hồ sơ nhà phát triển (sửa thông tin ở `src/data/developer.js`) | Không |
| `/about` | Giới thiệu ứng dụng | Không |
| `/help` | Trợ giúp (bài nâng cao A) | Không |
| `/u/:name`, `/p/:id`, `/saved`, `/search`, `/notifications` | Các trang mở rộng của dự án | Có |

- Dữ liệu bài viết nằm trong `AppProvider` bọc bên ngoài `<Routes>`, nên chuyển trang không làm mất State (Like, bài mới, vị trí đang chọn).
- URL không tồn tại hiển thị "Không tìm thấy trang."; `vercel.json` đã có rewrite để tải lại (F5) ở mọi URL khi deploy trên Vercel.

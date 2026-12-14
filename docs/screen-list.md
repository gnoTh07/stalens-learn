# Bảng kiểm kê màn hình — StatLens Learn (BTL-25 CSE122)

Tổng cộng: **34 tệp HTML** (phủ đủ 16/16 màn hình bắt buộc của đề tài và 18 màn hình mở rộng cho Bài giảng 2 chế độ, Smart Wiki, Mini Game Roguelike).  
> **Ghi chú quy ước đường dẫn:** Dự án tổ chức tệp giao diện theo cấu trúc thư mục `pages/<vai trò>/<tên>.html` đúng theo **Mục 20** của `docs/source/detai.md` (cột *"Tên file theo đề tài"* bên dưới đối chiếu trực tiếp với tên tệp ở Mục 8 của `detai.md`).

| # | Vai trò | Tệp giao diện | Tên file theo đề tài (`detai.md` §8) | CRUD / Trạng thái | Chức năng chính | SV phụ trách | Trạng thái |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: | :---: |
| 1 | Chung | `index.html` | `index.html` | R | Trang chủ giới thiệu 4 trụ cột, Phòng thí nghiệm thống kê & lộ trình 14 bài | SV1 | ✅ Xong |
| 2 | Chung | `pages/auth/login.html` | `login.html` | R | Đăng nhập mock + 3 nút đăng nhập nhanh | SV3 | ✅ Xong |
| 3 | Chung | `pages/auth/register.html` | `register.html` | C | Đăng ký tài khoản SV + validation | SV3 | ✅ Xong |
| 4 | Chung | `pages/auth/forgot-password.html` | `forgot-password.html` | U | Đặt lại mật khẩu mô phỏng | SV3 | ✅ Xong |
| 5 | Chung | `pages/common/profile.html` | `profile.html` | R/U | Hồ sơ cá nhân & đổi mật khẩu | SV3 | ✅ Xong |
| 6 | Chung | `pages/common/settings.html` | `settings.html` | R/U | Giao diện Sáng/Tối, chế độ đọc mặc định, khôi phục dữ liệu mẫu | SV3 | ✅ Xong |
| 7 | Chung | `pages/common/notifications.html` | `notifications.html` | R/U | Thông báo chấm bài & đánh dấu đã đọc | SV3 | ✅ Xong |
| 8 | Chung | `pages/common/403.html` | `403.html` | R | Báo lỗi phân quyền truy cập | SV3 | ✅ Xong |
| 9 | Chung | `pages/common/404.html` | `404.html` | R | Báo lỗi không tìm thấy trang | SV3 | ✅ Xong |
| 10 | Khách | `pages/visitor/distribution-preview.html` | `visitor-distribution-preview.html` | R | Xem thử biểu đồ Chuẩn & Nhị thức tương tác | SV1 | ✅ Xong |
| 11 | Khách | `pages/visitor/lesson-preview.html` | — | R | Đọc thử Bài 1 đầy đủ 2 chế độ + Smart Wiki | SV1 | ✅ Xong |
| 12 | Khách | `pages/visitor/topic-feedback.html` | `visitor-topic-feedback.html` | C/R | Gửi & xem góp ý chủ đề XSTK | SV1 | ✅ Xong |
| 13 | Sinh viên | `pages/student/dashboard.html` | `student-dashboard.html` | R/U | KPI học tập, nhiệm vụ bài tập GV giao, lộ trình 14 bài giảng, thông báo & kết quả bài nộp | SV1 | ✅ Xong |
| 14 | Sinh viên | `pages/student/lessons.html` | — | R | Danh mục 14 bài theo 4 cụm chương, tìm kiếm & lọc trạng thái | SV1 | ✅ Xong |
| 15 | Sinh viên | `pages/student/lesson.html` | — | R/U | Đọc bài 2 chế độ (giữ vị trí), hộp Liên hệ đời thường, Smart Wiki, đánh dấu hoàn thành | SV1 | ✅ Xong |
| 16 | Sinh viên | `pages/student/glossary.html` | — | R | Từ điển A–Z (40 thuật ngữ), tìm kiếm realtime, lọc theo Bài 1–14 | SV1 | ✅ Xong |
| 17 | Sinh viên | `pages/student/game.html` | — | C/R | Mini Game Roguelike "Xúc Xắc Tri Thức" tích hợp Bảng xếp hạng lớp & Thống kê cá nhân (+ `?mode=demo`) | SV1 | ✅ Xong |
| 18 | Sinh viên | `pages/student/leaderboard.html` | — | R | Chuyển hướng tương thích sang tab Bảng xếp hạng tích hợp trong `game.html?tab=leaderboard` | SV1 | ✅ Xong |
| 19 | Sinh viên | `pages/student/distribution-explorer.html` | `student-distribution-explorer.html` | C/R/U/D | Khám phá 4 phân phối SVG, tô vùng [a,b], lưu cấu hình | SV3 | ✅ Xong |
| 20 | Sinh viên | `pages/student/stats-calculator.html` | `student-stats-calculator.html` | C/R/D | Máy tính thống kê giải từng bước KaTeX + histogram + lịch sử | SV1 | ✅ Xong |
| 21 | Sinh viên | `pages/student/hypothesis-test.html` | `student-hypothesis-test.html` | C/R | Mục "Bài tập" trên Navbar: 13 bài tập kiểm định giả thuyết (5 bước chấm ngay) phủ đủ 6 dạng + nộp GV | SV2 | ✅ Xong |
| 22 | Sinh viên | `pages/student/formula-reference.html` | `student-formula-reference.html` | R | Flashcard 20 công thức + bảng tra Z, t, χ² tính trực tiếp | SV1 | ✅ Xong |
| 23 | Giảng viên | `pages/teacher/dashboard.html` | `teacher-dashboard.html` | R | Tổng quan lớp, bài nộp chờ chấm, lối tắt biên soạn | SV2 | ✅ Xong |
| 24 | Giảng viên | `pages/teacher/lesson-editor.html` | — | R/U | Sửa nội dung đời thường & hộp Liên hệ đời thường + xem trước 2 chế độ | SV2 | ✅ Xong |
| 25 | Giảng viên | `pages/teacher/glossary-manager.html` | — | C/R/U/D | Quản lý thuật ngữ Smart Wiki | SV2 | ✅ Xong |
| 26 | Giảng viên | `pages/teacher/quiz-bank.html` | — | C/R/U/D | Quản lý ngân hàng câu hỏi + nút Chạy thử mô phỏng 10.000 lần | SV2 | ✅ Xong |
| 27 | Giảng viên | `pages/teacher/dataset-builder.html` | `teacher-dataset-builder.html` | C/R/U | Quản lý & lưu trữ bộ dữ liệu mẫu | SV2 | ✅ Xong |
| 28 | Giảng viên | `pages/teacher/exercise-build.html` | `teacher-exercise-build.html` | C/R/U | Tạo/sửa bài tập kiểm định 6 dạng (tự sinh ô tham số + xem trước lời giải máy) & bật/tắt | SV2 | ✅ Xong |
| 29 | Giảng viên | `pages/teacher/grading.html` | `teacher-grading.html` | R/U | Chấm điểm 0–10 (hiển thị điểm tự chấm 5 bước), nhận xét, gửi thông báo tự động cho SV | SV2 | ✅ Xong |
| 30 | Giảng viên | `pages/teacher/class-analysis.html` | `teacher-class-analysis.html` | R | Biểu đồ hoàn thành 14 bài, top 10 câu sai nhiều nhất, thống kê trợ giúp | SV2 | ✅ Xong |
| 31 | Quản trị viên | `pages/admin/dashboard.html` | `admin-dashboard.html` | R/U | Tổng quan hệ thống, biểu đồ lượt chơi theo ngày, duyệt góp ý | SV3 | ✅ Xong |
| 32 | Quản trị viên | `pages/admin/user-management.html` | `admin-user-management.html` | C/R/U | Quản lý tài khoản, phân quyền, kích hoạt/vô hiệu hóa | SV3 | ✅ Xong |
| 33 | Quản trị viên | `pages/admin/distribution-config.html` | `admin-distribution-config.html` | R/U | Cấu hình danh mục phân phối & tham số mặc định | SV3 | ✅ Xong |
| 34 | Quản trị viên | `pages/admin/game-config.html` | — | R/U | Cấu hình luật chơi, chi phí mô phỏng, giá Bayes & trọng số bộ thẻ | SV3 | ✅ Xong |

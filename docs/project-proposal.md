# Đề xuất dự án — StatLens Learn (BTL-25 CSE122)

## 1. Ngữ cảnh & Vấn đề (P1–P4)
Xác suất Thống kê là học phần nền tảng cho sinh viên CNTT nhưng nhiều khái niệm "ẩn" (kỳ vọng, phương sai, Bayes, phân phối chuẩn/Student, p-value) khó hình dung nếu chỉ học qua công thức thuần túy:
- **P1:** Khó hình dung hình dạng các phân phối thay đổi theo tham số.
- **P2:** Tính tay trung bình, phương sai, khoảng tin cậy, kiểm định dễ sai và khó tự đối chiếu.
- **P3:** Giảng viên khó giao, chấm và theo dõi suy luận 5 bước của sinh viên một cách nhất quán.
- **P4:** Thiếu kênh luyện tập gắn với tình huống đời sống để kiểm chứng xác suất bằng trực giác và mô phỏng.

## 2. Mục tiêu & Điểm nhấn giải pháp
Xây dựng ứng dụng Web Frontend đa vai trò (HTML/CSS/JS thuần + Mock API/LocalStorage) gồm 3 điểm nhấn trực quan:
1. **Bài giảng song song 2 chế độ (Học thuật ↔ Đời thường)** kèm nút gập-mở **💡 Liên hệ đời thường** dưới mỗi định nghĩa, định lí, ví dụ và bài tập, kết hợp **Smart Wiki 2 lớp** tra cứu 40 thuật ngữ không đứt mạch đọc.
2. **Mini Game trắc nghiệm Roguelike ("Xúc Xắc Tri Thức")** với trợ giúp **Mô phỏng Monte Carlo thật** (minh họa Luật số lớn), **Gợi ý Bayes** (tự gạch đáp án vô lý theo điều kiện cập nhật) và **Rút thẻ trợ giúp** sau mỗi 5 câu.
3. **Phòng thí nghiệm thống kê trực quan:** Distribution Explorer (4 phân phối SVG), Stats Calculator giải từng bước KaTeX, bài tập kiểm định 5 bước và Flashcard 20 công thức + bảng tra Z/t/χ².

## 3. Vai trò & Phạm vi
- **Khách:** Đọc thử Bài 1 hai chế độ, xem biểu đồ mẫu, chơi thử mini game 5 câu, gửi góp ý chủ đề.
- **Sinh viên:** Học 14 bài giảng, tra từ điển A–Z, chơi mini game 20 câu & leo bảng xếp hạng, dùng máy tính thống kê, khám phá phân phối, nộp bài kiểm định 5 bước.
- **Giảng viên:** Biên tập bài giảng 2 chế độ, quản lý từ điển & ngân hàng câu hỏi (có chạy thử mô phỏng 10.000 lần), tạo bộ dữ liệu & bài tập, chấm bài có gửi thông báo và phân tích câu sai nhiều của lớp.
- **Quản trị viên:** Quản lý tài khoản, phân quyền, cấu hình danh mục phân phối và cân bằng thông số luật chơi / bộ thẻ Mini Game.

# Báo cáo khai báo sử dụng công cụ AI (AI Usage Disclosure)

Tài liệu này thực hiện theo mục 21 của `docs/source/detai.md`, ghi nhận trung thực phạm vi AI hỗ trợ, cách kiểm chứng và ranh giới giữa tính năng thật với dữ liệu mô phỏng.

## 1. Công cụ & Vai trò AI đã sử dụng
- **Công cụ:** Antigravity Coding Agent (lập kế hoạch + sinh mã nguồn + kiểm thử tự động).
- **Prompt chính:** Đặc tả đầy đủ trong `MASTER_PROMPT.md` (xây dựng từ 4 tài liệu gốc trong `docs/source/`: `detai.md`, `baigiang.md`, `baigiang_doithuong.md`, `wikiGlossaryMP.md`).

## 2. Phần do AI sinh & Phần sinh viên BẮT BUỘC tự kiểm chứng trước khi nộp/bảo vệ
1. **Mã nguồn HTML / CSS / JavaScript:** Toàn bộ cấu trúc 34 trang HTML, hệ thống Design Tokens (`css/`), tầng dữ liệu kép (`js/api.js`), bộ parse Markdown + Smart Wiki (`js/modules/markdown.js`, `wiki-glossary.js`, `lesson-renderer.js`), engine Mini Game (`js/games/`) và công cụ toán học (`js/modules/distribution.js`, `calculator.js`) được AI sinh theo thiết kế trong `MASTER_PROMPT.md`.
   - *Trách nhiệm của sinh viên:* Đọc hiểu từng module thuộc phần phân công (`docs/team-assignment.md`), tự tay thực hiện chỉnh sửa nhỏ và giải thích lại bằng lời của mình trong video OBS.
2. **Nội dung học liệu & Ngân hàng câu hỏi:**
   - 14 bài giảng gốc (39 mục) được trích xuất nguyên văn từ `docs/source/baigiang.md` và `baigiang_doithuong.md` bằng `scripts/build-lessons.mjs`.
   - Trong 139 block có hộp **💡 Liên hệ đời thường**: **17 đoạn** trích từ bản đời thường (`source: "doithuong"`) và **122 đoạn** do AI biên soạn bổ sung (`source: "authored"`, hiển thị nhãn *"Biên soạn bổ sung"* ngay trên giao diện) — sinh viên cần rà soát lại độ chính xác sư phạm.
   - **68 câu hỏi Mini Game** trong `data/quiz-seed.json` được AI biên soạn dựa trên các ví dụ và bài tập có thật trong giáo trình — sinh viên cần kiểm tra lại đề bài và lời giải trước khi công bố chính thức.
   - **13 bài tập kiểm định giả thuyết** trong `data/exercises-seed.json` phủ đủ 6 dạng kiểm định (gồm **9 bài** lấy trực tiếp từ ví dụ Bài 11–12 trong giáo trình và **4 bài** biên soạn bổ sung), đã được kiểm chứng tự động bằng `scripts/verify-exercises.mjs`.

## 3. Cách kiểm chứng kỹ thuật & toán học đã thực hiện
- **Kiểm chứng bài giảng & Smart Wiki (`node scripts/build-lessons.mjs`):** Khẳng định ghép đủ 14/14 bài, 39/39 mục (100%), 0 lỗi thiếu `realLife`, 456 thẻ `wiki-term` render sạch không vỡ LaTeX.
- **Kiểm chứng logic Mini Game (`node scripts/test-engine.mjs`):** 4/4 bộ unit test với seed cố định pass (trừ điểm/lượt đúng, không âm, Bayes không tự loại đáp án, thưởng Thám tử Bayes +5, rút thẻ đúng sau câu 5/10/15, hết 3 mạng kết thúc run).
- **Kiểm chứng toán học 68 câu hỏi (`node scripts/verify-quiz.mjs`):** Kiểm tra toàn bộ schema, đối chiếu `sectionKey`, và chạy **100.000 lần mô phỏng Monte Carlo thật** cho toàn bộ 24 câu có mô phỏng — tất cả đạt sai lệch `|estimate - expected| ≤ 0.01` và khớp đáp án số `≤ 0.0005`.
- **Kiểm chứng bài tập kiểm định 5 bước (`node scripts/verify-exercises.mjs`):** Đối chiếu kết quả tính của `hypothesis-engine.js` trên toàn bộ 13 bài (sai lệch `≤ 0,01`), kiểm tra độ chính xác hàm phân vị `z(0,025)=1,960` và `t(0,05;20)=1,725`, kiểm tra đủ 6 dạng bài và 5 câu hỏi mỗi bài.
- **Kiểm chứng liên kết & trình duyệt:** Chạy `node scripts/check-links.mjs`, `node --check` toàn bộ tệp JS, kiểm tra không có `style="` trong HTML và smoke-test trực tiếp trên trình duyệt tại `http://localhost:5500`.

## 4. Phân biệt tính năng THẬT vs MÔ PHỎNG (Mock)
- **Chạy thật 100% trên trình duyệt:** Thuật toán mô phỏng Monte Carlo (PRNG `mulberry32`, Box–Muller, rút hộp không hoàn lại, rejection sampling Bayes), tính toán xác suất Chuẩn/Nhị thức/Poisson/Student/Chi-square, máy tính thống kê & kiểm định 5 bước, vẽ biểu đồ SVG, parse Markdown + Smart Wiki 2 lớp, render công thức KaTeX.
- **Mô phỏng Frontend (Mock):** Đăng nhập/phân quyền (`js/auth.js` dùng `localStorage`, không có backend/JWT thật), lưu trữ CRUD (`js/api.js` fallback sang `localStorage` seed từ `db.json` khi không chạy JSON Server), 28 lượt chơi mẫu (`isSampleData: true`) trong `gameRuns` để minh họa bảng xếp hạng và phân tích lớp.

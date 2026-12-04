# StatLens Learn — Hệ thống hỗ trợ học tập Xác suất Thống kê gắn với đời sống

Sản phẩm Bài tập lớn **BTL-25 (StatLens)** — Học phần **Phát triển ứng dụng Web cơ bản (CSE122)**, Khoa CNTT, Đại học Thủy Lợi.  
Tech stack: **HTML5 ngữ nghĩa + CSS3 thuần (Design Tokens Sáng/Tối) + JavaScript ES Modules thuần + KaTeX CDN + SVG**, hoàn toàn không dùng framework/thư viện UI.

## Tính năng nổi bật
1. **Bài giảng 2 chế độ (`📘 Học thuật` ↔ `☕ Đời thường`) + nút `💡 Liên hệ đời thường`:**
   - Toàn bộ 14 bài giảng (39 mục) được ghép cặp tự động từ `docs/source/baigiang.md` và `docs/source/baigiang_doithuong.md`.
   - Chuyển chế độ tức thì không reload trang, giữ nguyên vị trí đọc; dưới mỗi định nghĩa/định lí/ví dụ/bài tập ở chế độ Học thuật đều có hộp gập-mở **Liên hệ đời thường** (gắn nhãn rõ *"Từ bản đời thường"* hoặc *"Biên soạn bổ sung"*).
2. **Smart Wiki & Glossary 2 lớp:**
   - 40 thuật ngữ XSTK cốt lõi gắn bằng cú pháp an toàn `[[id|label]]` (không làm hỏng công thức KaTeX).
   - Desktop: Hover (220ms) hiện Preview Popover tự lật chống tràn màn hình; Click mở Side Drawer. Mobile/Tablet: Tap mở Bottom Sheet. Có trang Từ điển A–Z tìm kiếm realtime.
3. **Mini Game trắc nghiệm Roguelike ("Xúc Xắc Tri Thức"):**
   - 20 câu / 4 tầng, 3 mạng ❤️, điểm khởi đầu 50đ, 68 câu hỏi đã xác minh toán học.
   - **Mô phỏng Monte Carlo thật trong trình duyệt:** Chọn `N = 10 / 50 / 200 / 1000` (chi phí `3 / 8 / 15 / 25` điểm + 1 lượt), vẽ histogram SVG minh họa Luật số lớn.
   - **Gợi ý Bayes:** Tốn 10đ + 1 lượt, mở manh mối cập nhật; sinh viên **tự bấm gạch bỏ tối đa 2 đáp án vô lý** (hệ thống không tự loại) để nhận thưởng **Thám tử Bayes (+5đ)**.
   - **Rút thẻ Roguelike sau mỗi 5 câu (câu 5, 10, 15):** Lật chọn 1 trong 3 thẻ hồi lượt trợ giúp (kiến trúc mở rộng qua `effectHandlers`).
4. **Đầy đủ 4 vai trò & phòng thí nghiệm trực quan:**
   - Distribution Explorer (4 phân phối SVG), Stats Calculator (giải từng bước KaTeX), **Kiểm định giả thuyết 5 bước chấm tự động** (13 bài phủ đủ 6 dạng từ Bài 11–12, kèm nộp bài cho Giảng viên), Flashcard 20 công thức + bảng tra Z/t/χ² tính trực tiếp, và bộ công cụ quản trị cho Giảng viên & Quản trị viên.

## Cách chạy dự án trên máy cá nhân

> **Lưu ý:** Vì dự án dùng ES Modules (`type="module"`) và `fetch('./db.json')`, cần chạy qua HTTP server (không mở trực tiếp bằng `file://`).

### Cách 1 (Khuyến nghị — không cần cài npm)
```bash
cd project/statlens-learn
node scripts/serve.mjs
```
Mở trình duyệt tại: **http://localhost:5500**  
*(Ứng dụng tự động fallback sang `LocalStorage` seed từ `db.json` khi không chạy JSON Server — sẵn sàng triển khai tĩnh trên GitHub Pages).*

### Cách 2 (Tùy chọn chạy kèm JSON Server)
```bash
npx.cmd json-server db.json --port 3000
```
Sau đó mở `http://localhost:5500` — `js/api.js` sẽ tự phát hiện và kết nối REST API tại `http://localhost:3000`.

## Tài khoản Demo (mật khẩu chung: `123456`)
| Vai trò | Email | Mật khẩu |
| :--- | :--- | :---: |
| **Sinh viên (SV1)** | `sv1@statlens.vn` | `123456` |
| **Sinh viên (SV2)** | `sv2@statlens.vn` | `123456` |
| **Sinh viên (SV3)** | `sv3@statlens.vn` | `123456` |
| **Giảng viên** | `gv@statlens.vn` | `123456` |
| **Quản trị viên** | `admin@statlens.vn` | `123456` |

Trang đăng nhập có sẵn 3 nút **Đăng nhập nhanh** cho Sinh viên, Giảng viên và Quản trị viên.

## Các script kiểm thử & xây dựng dữ liệu
- `node scripts/serve.mjs` — Khởi chạy static server cổng 5500.
- `node scripts/build-lessons.mjs` — Parse 2 file bài giảng nguồn → `data/lessons.json` + merge `db.json`.
- `node scripts/test-engine.mjs` — Unit test logic thuần của `quiz-engine.js` với seed cố định.
- `node scripts/verify-quiz.mjs` — Kiểm tra schema 68 câu hỏi và chạy 100.000 lần mô phỏng Monte Carlo đối chiếu đáp án (thêm `--write` để ghi vào `db.json`).
- `node scripts/verify-exercises.mjs` — Kiểm tra 13 bài tập kiểm định giả thuyết (6 dạng, 5 bước/bài) và độ chính xác bảng phân vị (thêm `--write` để ghi vào `db.json`).
- `node scripts/check-links.mjs` — Kiểm tra toàn bộ liên kết nội bộ trong HTML và JS.

## Backlog mở rộng thẻ Roguelike (cho phiên bản sau MVP)
Nhờ thiết kế `effectHandlers` trong `js/games/cards.js`, có thể thêm nhanh các loại thẻ mới:
- Thẻ **Hồi 1 mạng ❤️** (tối đa không vượt `maxLives`).
- Thẻ **Giảm 50% chi phí Mô phỏng** trong tầng tiếp theo.
- Thẻ **Nhân đôi điểm câu tiếp theo (×2)**.
- Thẻ **Khiên bảo vệ chuỗi đúng** (sai 1 câu không mất streak).

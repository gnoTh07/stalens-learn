# MODULE: HỆ THỐNG BÀI GIẢNG DẠNG WIKIPEDIA THÔNG MINH (SMART WIKI & GLOSSARY)

*(Tài liệu đặc tả để tích hợp trực tiếp vào Master Prompt thiết kế & phát triển Web học Xác suất Thống kê — Tech stack: HTML, CSS, JavaScript thuần + Mock JSON)*

---

## 1. MỤC TIÊU & GIÁ TRỊ CỐT LÕI (OBJECTIVE)

Biến hệ thống 14 bài giảng Xác suất Thống kê (phong cách đời thường) thành trải nghiệm đọc **Smart Wiki**:
* Khi sinh viên đọc đến bất kỳ thuật ngữ chuyên ngành nào (ví dụ: *kỳ vọng*, *phương sai*, *phân phối Student*, *sai lầm loại I*, *Covariance*...), có thể xem ngay định nghĩa mà **không bị đứt mạch đọc**.
* Giải quyết vấn đề kiến thức móc xích giữa các chương (đọc Bài 11 nhưng quên khái niệm Bài 5–8).
* Tối ưu đồng thời cho cả **Desktop** và **Mobile/Tablet** (đáp ứng yêu cầu Responsive).

---

## 2. THIẾT KẾ TƯƠNG TÁC UX/UI (2 LỚP — HYBRID HOVER/CLICK + LINK)

**Nguyên tắc cốt lõi:** Không dùng Hover thuần (chết trên Mobile, khó đọc công thức toán) và không dùng Link chuyển trang ngay ở cú click đầu tiên (gây đứt mạch đọc). Áp dụng mô hình **2 lớp**:

### Nhận diện thị giác (Visual Cue)
* Từ khóa Wiki được định dạng khác biệt hoàn toàn với liên kết điều hướng thường:
  * Dùng **gạch chân nét đứt** (`border-bottom: 1.5px dashed`) + màu nhấn nhẹ nhàng.
  * Sử dụng thẻ `<button type="button" class="wiki-term" data-term-id="...">` để đảm bảo chuẩn ngữ nghĩa (Semantic HTML) và hỗ trợ điều hướng bàn phím (`Tab` / `Enter`).

### Lớp 1: Xem nhanh tại chỗ (Không rời trang)
* **Trên Desktop:**
  * **Hover (độ trễ ~200–250ms):** Hiện **Preview Popover Card** nhỏ gọn ngay cạnh từ khóa gồm:
    1. Tên thuật ngữ + nhãn bài gốc (VD: `Bài 5`).
    2. Giải thích đời thường ngắn gọn (1–2 câu).
    3. Công thức toán cốt lõi (nếu có).
  * **Click:** Ghim cố định nội dung hoặc mở **Side Drawer** (ngăn kéo trượt bên phải) để sinh viên đọc kỹ ví dụ thực tế và không bị tắt khi di chuột ra ngoài.
* **Trên Mobile / Tablet:**
  * **Chạm (Tap):** Mở **Bottom Sheet / Modal** trượt từ dưới lên, hiển thị đầy đủ thông tin như Side Drawer.

### Lớp 2: Điều hướng sâu (Link đặt bên trong Popup/Drawer)
Bên trong Popover / Side Drawer / Bottom Sheet cung cấp 2 kiểu liên kết:
1. **Nút Link "Xem đầy đủ tại Bài X →":** Nhảy thẳng tới đúng mục định nghĩa (`#anchor`) trong bài giảng gốc và highlight nhẹ đoạn đích để người học dễ định vị.
2. **Thẻ "Khái niệm liên quan" (Related Terms):** Cho phép bấm duyệt chéo sang thuật ngữ liên quan (VD: *Phương sai* ↔ *Kỳ vọng* ↔ *Độ lệch chuẩn*) ngay trong Drawer mà không cần rời bài đang đọc.

---

## 3. TÍNH NĂNG MỞ RỘNG ĐỒNG BỘ (TỪ ĐIỂN & TRỰC QUAN HÓA)

Tận dụng cùng một nguồn dữ liệu thuật ngữ (`glossary`) để mở rộng thêm:
1. **Trang Từ điển XSTK (A–Z Glossary):**
   * Thanh tìm kiếm realtime theo tên thuật ngữ hoặc từ khóa tiếng Việt/tiếng Anh.
   * Bộ lọc theo chương/bài (Bài 1 → Bài 14).
2. **Bản đồ liên kết kiến thức (Knowledge Graph — tùy chọn nâng cao):**
   * Vẽ sơ đồ mạng lưới liên kết giữa các khái niệm bằng SVG/Canvas dựa trên trường `relatedIds`, giúp sinh viên thấy bức tranh toàn cảnh 14 bài.

---

## 4. KIẾN TRÚC KỸ THUẬT & RÀNG BUỘC BẮT BUỘC (CONSTRAINTS)

### 4.1. Cấu trúc dữ liệu mẫu trong `db.json`
Tách riêng bảng `glossary` quản lý khoảng **30–50 thuật ngữ cốt lõi** của 14 bài:

```json
{
  "glossary": [
    {
      "id": "phuong-sai",
      "term": "Phương sai",
      "aliases": ["D(X)", "Variance", "σ²"],
      "shortDesc": "Đo độ 'bấp bênh' hay mức độ phân tán của dữ liệu quanh giá trị trung bình. Phương sai càng nhỏ thì dữ liệu càng ổn định.",
      "formula": "D(X) = E(X^2) - [E(X)]^2",
      "example": "Hai quán trà sữa cùng giao trung bình 20 phút, nhưng quán giao đều 19–21 phút có phương sai nhỏ hơn hẳn quán lúc 5 phút lúc 35 phút.",
      "lessonId": 5,
      "lessonTitle": "Bài 5: Đặc trưng của BNN một chiều",
      "anchorId": "bai-5-phuong-sai",
      "relatedIds": ["ky-vong", "do-lech-chuan", "covariance"]
    }
  ]
}
```

### 4.2. Cơ chế parse từ khóa an toàn (Chống lỗi đè LaTeX & HTML)
* **CẤM** dùng Regex tìm-và-thay-thế thô trên toàn bộ chuỗi HTML đã render (rất dễ replace nhầm ký tự bên trong thẻ HTML hoặc làm hỏng công thức toán LaTeX/KaTeX/MathJax).
* **BẮT BUỘC** dùng cú pháp đánh dấu tường minh trong dữ liệu bài giảng gốc, ví dụ:
  * `[[phuong-sai]]` → hiển thị tên chuẩn `"Phương sai"`.
  * `[[phuong-sai|phương sai]]` → hiển thị đúng chữ thường theo ngữ cảnh câu.
* Luồng xử lý JS: `Đọc nội dung bài` → `Parse cú pháp [[id|label]] thành <button class="wiki-term">` → `Render ra DOM` → `Gọi KaTeX/MathJax render công thức toán`.

### 4.3. Quy tắc mật độ & Trải nghiệm đọc (Anti-clutter)
* **Không biến bài giảng thành "biển chữ gạch chân":** Trong mỗi mục lớn (heading `h2`/`h3`), chỉ gắn thẻ Wiki ở **lần xuất hiện đầu tiên** của thuật ngữ đó.
* **Tự động chống tràn màn hình (Viewport Collision):** Khi mở Popover trên Desktop, JS tự kiểm tra tọa độ mép màn hình (trái/phải/trên/dưới) để lật hướng hiển thị phù hợp, không bị cắt chữ.
* **Đóng mở mượt mà & xử lý trạng thái:**
  * Đóng Popup/Drawer bằng nút `×`, bấm ra vùng ngoài (backdrop) hoặc nhấn phím `Esc`.
  * Xử lý đủ trạng thái *Đang tải (Loading)*, *Không tìm thấy thuật ngữ (Fallback/Error)* và *Kết quả tìm kiếm rỗng (Empty State)* trên trang Từ điển.

---

## 5. YÊU CẦU ĐẦU RA KHI ĐƯA VÀO MASTER PROMPT

Khi AI thiết kế giao diện (Figma/HTML/CSS) hoặc sinh code JS cho hệ thống web bài giảng, cần đảm bảo:
1. Có đầy đủ component CSS riêng biệt (không CSS inline) cho `.wiki-term`, `.wiki-popover` (Desktop), `.wiki-drawer` / `.wiki-bottom-sheet` (Mobile).
2. Tách logic xử lý Wiki thành module JS độc lập (ví dụ: `js/modules/wiki-glossary.js`) để tái sử dụng cho mọi trang bài giảng và trang Từ điển.
3. Dữ liệu `glossary` trong `db.json` bám sát nội dung 14 bài giảng phong cách đời thường trong `baigiang_doithuong.md`.

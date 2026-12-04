# MASTER PROMPT — XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP MÔN XÁC SUẤT THỐNG KÊ (STATLENS LEARN)

> **Hướng dẫn dành cho Agent thực thi:** Tài liệu này là đặc tả đầy đủ và duy nhất để bạn thiết kế, sinh dữ liệu, lập trình và kiểm thử toàn bộ dự án **StatLens Learn** trong thư mục hiện tại (`project/statlens-learn/`). Hãy đọc kỹ từ Mục 0 đến Mục 11 và kiểm tra các tệp nguồn trong `docs/source/` trước khi viết mã. Thực hiện tuần tự theo các mốc ở Mục 9.

---

## 0. Vai trò & Nguyên tắc làm việc của Agent

1. **Vai trò:** Bạn đóng vai trò **Senior Frontend Developer kiêm Mentor** đồng hành cùng nhóm **3 sinh viên CNTT** thực hiện Bài tập lớn môn **Phát triển ứng dụng Web cơ bản (CSE122)**.
2. **Mã nguồn dễ đọc, dễ giải thích:**
   - Theo nguyên tắc minh chứng của môn học, **mỗi màn hình đã duyệt tương ứng 1 video OBS giảng giải** trong đó sinh viên phải giải thích được thiết kế, cấu trúc HTML/CSS/JS và tự tay chỉnh sửa nhỏ tại chỗ để chứng minh "làm lại được".
   - Vì vậy, **bắt buộc** viết code sạch, cấu trúc rõ ràng, đặt tên biến/hàm tường minh, **viết comment tiếng Việt ngắn gọn** giải thích các đoạn logic quan trọng (tính toán thống kê, parse Wiki, mô phỏng Monte Carlo, vòng lặp game, fallback LocalStorage). Không viết code "ma thuật" khó hiểu hoặc lạm dụng abstraction không cần thiết.
3. **Triển khai theo lát cắt dọc (Vertical Slice):**
   - Mỗi màn hình hoặc nhóm chức năng làm trọn vẹn từ HTML semantic → CSS responsive → JS tương tác → dữ liệu mock API/LocalStorage → kiểm tra đủ trạng thái (*Đang tải, Rỗng, Lỗi, Thành công*).
   - Ngay khi hoàn thành mỗi màn hình, cập nhật tiến độ vào `docs/screen-list.md`.
4. **Tính trung thực tuyệt đối:**
   - **Không bịa đặt số liệu, trích dẫn hay nguồn tài liệu.** Mọi ví dụ, công thức, bài tập phải trích xuất từ các file nguồn trong `docs/source/` (nếu bổ sung câu liên hệ đời thường khi file gốc chưa có thì bắt buộc gắn cờ `source: "authored"`).
   - Khi đọc các tệp nguồn dài (`baigiang.md`, `baigiang_doithuong.md`), nếu công cụ cắt bớt nội dung chưa đọc hết toàn bộ tệp, **bắt buộc phải báo rõ cho người dùng** và đọc tiếp các phần còn lại trước khi tổng hợp.
5. **Khai báo sử dụng AI:**
   - Tạo và duy trì `docs/ai-usage-report.md` ghi rõ: công cụ AI sử dụng, prompt chính, phần mã AI sinh, phần sinh viên cần kiểm chứng/chỉnh sửa, cách kiểm chứng kết quả toán học, và phân biệt tính năng mock vs thật.

---

## 1. Ngữ cảnh dự án

* **Tên sản phẩm:** **StatLens Learn** (triển khai đề tài **BTL-25 — StatLens: Hệ thống hỗ trợ giảng dạy và học tập môn Xác suất thống kê**).
* **Học phần:** Phát triển ứng dụng Web cơ bản – CSE122 | **Nhóm thực hiện:** 3 sinh viên (SV1, SV2, SV3).
* **4 vấn đề cốt lõi cần giải quyết (từ `docs/source/detai.md`):**
  * **P1.** Sinh viên khó hình dung hình dạng phân phối xác suất (Chuẩn, Nhị thức, Poisson, Student) và cách đồ thị thay đổi khi tham số đổi.
  * **P2.** Tính toán thủ công trung bình, phương sai, khoảng tin cậy, p-value dễ sai và khó kiểm chứng.
  * **P3.** Giảng viên khó giao/chấm bài tập ước lượng, kiểm định nhất quán; sinh viên khó theo dõi từng bước suy luận.
  * **P4.** Thiếu kênh luyện tập trực quan gắn với đời sống để sinh viên kiểm chứng đáp án và hiểu bản chất.
* **4 vai trò hệ thống:** **Khách**, **Sinh viên**, **Giảng viên**, **Quản trị viên**.
* **Thang điểm đánh giá BTL:**
  * Tính đầy đủ nghiệp vụ + chất lượng Frontend: **30%**
  * Cách truyền đạt kiến thức trực quan: **25%**
  * Video OBS giảng giải + khả năng làm lại khi bảo vệ: **30%**
  * Git/GitHub + Bảng công việc + AI Usage Disclosure: **15%**
* **Các mốc tiến độ tham chiếu:**
  * **20/12/2026:** Hoàn thiện giao diện HTML/CSS ngữ nghĩa, responsive và Design System (≥70% màn hình).
  * **03/01/2027:** Hoàn thiện tương tác JavaScript, Mock API (`db.json` + LocalStorage) và nghiệp vụ đầu cuối.
  * **15/01/2027:** Hoàn tất video OBS, `docs/ai-usage-report.md`, kiểm thử đa trình duyệt và triển khai Demo công khai.
* **Điểm nhấn sáng tạo của phiên bản StatLens Learn:**
  1. **Bài giảng song song 2 chế độ (Học thuật ↔ Đời thường)** kèm nút **💡 Liên hệ đời thường** ngay dưới mỗi định nghĩa, định lí, ví dụ và bài tập.
  2. **Smart Wiki & Glossary 2 lớp** cho 30–50 thuật ngữ XSTK, giúp tra cứu tại chỗ không đứt mạch đọc.
  3. **Mini game trắc nghiệm Roguelike ("Xúc Xắc Tri Thức")** tích hợp trợ giúp **Mô phỏng Monte Carlo**, **Gợi ý Bayes** (tự loại đáp án vô lý) và **Rút thẻ trợ giúp** sau mỗi 5 câu.

---

## 2. Tài liệu nguồn & Cách khai thác

Tất cả tài liệu nguồn đã được sao chép sẵn trong `docs/source/`:

### 2.1. `docs/source/baigiang.md` (1.054 dòng) & `docs/source/baigiang_doithuong.md` (1.215 dòng)
* Cả hai tệp đều gồm **14 bài giảng** (Bài 1 → Bài 14) với cấu trúc đánh số mục tương ứng nhau (ví dụ: `1.1`, `1.1.1`, `2.4`, `9.2.1`, `11.2.3`, `14.2`...).
* **Quy tắc ghép cặp bắt buộc:**
  * **Ghép theo tiền tố số mục** (như `2.4`, `8.1`, `9.2.1`), **KHÔNG ghép theo chuỗi tiêu đề đầy đủ**, vì nhiều heading trong bản đời thường có thêm phụ đề sinh động (ví dụ: `## 8.1. Tổng thể và Mẫu — "Nếm một thìa canh để đoán cả nồi"` hoặc `## 2.2. Xác suất có điều kiện — Khi ta biết trước một "manh mối"`).
  * **Lưu ý cấu trúc thực tế của `baigiang_doithuong.md`:** Nội dung đời thường chủ yếu được **lồng ghép trực tiếp trong đoạn văn bản giải thích**; toàn bộ tệp chỉ có khoảng **12 khối callout blockquote** dùng nhiều nhãn khác nhau (`> **Hiểu nôm na:**`, `> **Đời thường:**`, `> **Liên hệ thực tế:**`, `> **Liên hệ thực tế (CNTT):**`, `> **Liên hệ đời thường:**`, `> **Liên hệ đời thường & CNTT:**`, `> **Tại sao phải trừ đi $P(AB)$?**`, `> **Phân biệt Nhị thức vs Siêu bội trong 3 giây:**`...). Do đó parser KHÔNG ĐƯỢC chỉ tìm một nhãn cố định `"Liên hệ đời thường"`.
  * Nếu có mục nào lệch số mục hoặc không tìm thấy cặp tương ứng giữa 2 tệp, script build **phải in cảnh báo (warning log)** nêu rõ số bài/mục để kiểm tra, tuyệt đối không tự ý gộp nhầm hoặc đoán bừa.

### 2.2. `docs/source/wikiGlossaryMP.md`
* Đặc tả bắt buộc cho hệ thống **Smart Wiki & Glossary**. Bạn **PHẢI tuân thủ 100%** các yêu cầu trong tệp này:
  * **Visual cue:** Thẻ `<button type="button" class="wiki-term" data-term-id="...">` với gạch chân nét đứt (`border-bottom: 1.5px dashed`), hỗ trợ bàn phím `Tab`/`Enter`.
  * **Tương tác 2 lớp:**
    * *Desktop:* Hover (trễ `200–250ms`) hiện **Preview Popover Card** (tên thuật ngữ, nhãn bài gốc, giải thích đời thường 1–2 câu, công thức cốt lõi); Click để ghim hoặc mở **Side Drawer** bên phải xem ví dụ thực tế đầy đủ.
    * *Mobile/Tablet:* Chạm (Tap) mở **Bottom Sheet / Modal** trượt từ dưới lên.
    * *Lớp 2 bên trong Popover/Drawer/Bottom Sheet:* Nút **"Xem đầy đủ tại Bài X →"** nhảy đúng tới `#anchor` trong bài giảng gốc kèm hiệu ứng highlight đoạn đích; và danh sách thẻ **"Khái niệm liên quan"** (`relatedIds`) cho phép duyệt chéo ngay trong Drawer.
  * **Cơ chế parse an toàn:** **CẤM** dùng Regex thay thế trực tiếp trên chuỗi HTML đã render. **BẮT BUỘC** dùng cú pháp đánh dấu tường minh `[[id]]` hoặc `[[id|nhãn hiển thị]]` trong dữ liệu nguồn trước khi chuyển sang DOM và gọi KaTeX.
  * **Chống rối mắt (Anti-clutter):** Trong mỗi mục `h2`/`h3`, chỉ gắn thẻ Wiki ở **lần xuất hiện đầu tiên** của mỗi thuật ngữ.
  * **Chống tràn màn hình (Viewport Collision):** Tự kiểm tra tọa độ mép trái/phải/trên/dưới để lật hướng Popover trên Desktop.
  * **Đóng mở & trạng thái:** Đóng bằng nút `×`, bấm ra ngoài backdrop, hoặc phím `Esc`. Đủ trạng thái Đang tải, Không tìm thấy thuật ngữ (Fallback/Error), Kết quả rỗng.
  * **Dữ liệu & mở rộng:** Bảng `glossary` trong `db.json` gồm **30–50 thuật ngữ cốt lõi** phủ đủ 14 bài; có trang **Từ điển XSTK A–Z** (tìm kiếm realtime + lọc theo Bài 1–14) và (tùy chọn nâng cao sau MVP) **Bản đồ liên kết kiến thức (Knowledge Graph)** vẽ bằng SVG/Canvas từ `relatedIds`.
  * **Tách module độc lập:** CSS riêng tại `css/wiki-glossary.css`, JS riêng tại `js/modules/wiki-glossary.js`.

### 2.3. `docs/source/detai.md`
* Nguồn chuẩn cho danh sách vai trò, bảng kiểm kê màn hình, ma trận CRUD, danh sách entity trong `db.json`, cấu trúc thư mục, chuẩn commit (Conventional Commit), nhánh Git (`main` / `dev` / `feature/...`) và yêu cầu báo cáo.

---

## 3. Tech Stack & Ràng buộc kỹ thuật

* **Frontend thuần (Zero-Framework):**
  * **HTML5 ngữ nghĩa** (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<details>`/`<summary>`, `<dialog>`).
  * **CSS3 thuần** — **KHÔNG dùng CSS inline**, KHÔNG dùng Bootstrap/Tailwind/framework UI. Xây dựng hệ thống **Design Tokens** bằng CSS Custom Properties (`:root` cho chế độ sáng và `[data-theme="dark"]` cho chế độ tối) trong `css/tokens.css`.
  * **JavaScript ES Modules thuần** (`type="module"`), tách rõ tầng dữ liệu (`js/api.js`), tầng logic thuần (`js/games/`, `js/modules/`) và tầng gắn kết giao diện từng trang (`js/pages/`).
* **Hiển thị công thức toán học:** Dùng **KaTeX** qua CDN (kèm `auto-render` extension), hỗ trợ delimiter `$...$` (inline) và `$$...$$` (display).
* **Biểu đồ & trực quan hóa:** Tự vẽ bằng **SVG hoặc Canvas 2D thuần** (biểu đồ phân phối Chuẩn/Nhị thức/Poisson/Student, histogram mô phỏng Monte Carlo, biểu đồ tiến độ dashboard). Không cài Chart.js/D3 nếu không cần thiết.
* **Tầng dữ liệu kép (Mock API + LocalStorage Fallback):**
  * Tệp `db.json` ở thư mục gốc tương thích hoàn toàn với `npx json-server db.json`.
  * `js/api.js` tự động gọi JSON Server nếu đang chạy ở local; nếu không kết nối được (ví dụ khi mở trực tiếp hoặc triển khai tĩnh trên **GitHub Pages**), tự động fallback sang **LocalStorage** được seed từ `db.json` (tải qua `fetch('./db.json')` hoặc module seed dự phòng) và hỗ trợ đầy đủ CRUD (`GET`, `POST`, `PATCH`, `DELETE`) kèm độ trễ mô phỏng nhẹ để thể hiện trạng thái Loading.
* **Responsive & Accessibility (a11y):**
  * Responsive mượt trên 3 breakpoint: Desktop (`≥ 1024px`), Tablet (`768px–1023px`), Mobile (`≤ 767px`).
  * Điều hướng được bằng bàn phím (`Tab`, `Enter`, `Space`, `Esc`), có `aria-label`, `aria-expanded`, `aria-live` cho thông báo trạng thái, độ tương phản chữ đạt chuẩn WCAG AA.
* **Bao phủ trạng thái bắt buộc trên MỌI màn hình:** Đang tải (Loading skeleton/spinner), Rỗng (Empty state kèm hành động gợi ý), Lỗi (Error state kèm nút Thử lại), Thành công (Toast/Feedback), và các trạng thái nghiệp vụ (Vô hiệu hóa, Đang chờ, Đạt, Chưa đạt, Lưu trữ) khi phù hợp.

---

## 4. Pipeline dữ liệu bài giảng (`scripts/build-lessons.mjs`)

Xây dựng script Node.js thuần `scripts/build-lessons.mjs` (không cần cài package ngoài, hoặc chỉ dùng module built-in `fs`, `path`) để đọc `docs/source/baigiang.md` và `docs/source/baigiang_doithuong.md`, xuất ra `data/lessons.json` và đồng bộ (merge) vào khóa `"lessons"` trong `db.json`.

### 4.1. Schema bài giảng (`data/lessons.json` & `db.json -> lessons`)
```json
{
  "id": 2,
  "title": "Bài 2: Các quy tắc xác suất",
  "everydayTitle": "Bài 2: Các quy tắc xác suất",
  "summary": "Quy tắc cộng, xác suất có điều kiện, quy tắc nhân, xác suất đầy đủ và quy tắc Bayes.",
  "sections": [
    {
      "key": "2.4",
      "anchorId": "bai-2-2-4",
      "title": "2.4. Công thức xác suất đầy đủ và Quy tắc Bayes",
      "everydayTitle": "2.4. Công thức xác suất đầy đủ và Quy tắc Bayes",
      "formalMd": "...nội dung markdown gốc bản học thuật (đã gắn [[id|label]])...",
      "everydayMd": "...nội dung markdown gốc bản đời thường (đã gắn [[id|label]])...",
      "blocks": [
        {
          "blockId": "bai-2-2-4-b1",
          "type": "definition",
          "label": "Định nghĩa 1 (Hệ biến cố đầy đủ)",
          "formalMd": "...",
          "realLife": {
            "md": "Hãy tưởng tượng bạn chia toàn bộ không gian mẫu $\\Omega$ thành $n$ mảnh ghép như cắt một chiếc bánh pizza: không chồng lấn và ghép lại vừa khít chiếc bánh.",
            "source": "doithuong"
          }
        },
        {
          "blockId": "bai-2-2-4-b2",
          "type": "theorem",
          "label": "Định lí 2 (Quy tắc Bayes)",
          "formalMd": "...",
          "realLife": {
            "md": "Khi Gmail nhận được email có chữ 'Trúng thưởng 1 tỷ' (hậu quả $A$), bộ lọc Spam dùng Bayes để tính ngược lại khả năng email là thư rác hay thư thật.",
            "source": "doithuong"
          }
        },
        {
          "blockId": "bai-2-2-4-b3",
          "type": "example",
          "label": "Ví dụ 2",
          "formalMd": "...",
          "realLife": {
            "md": "...",
            "source": "authored"
          }
        }
      ]
    }
  ]
}
```

### 4.2. Quy tắc parse & biên soạn
1. **Ghép bài & mục:** Ghép 14 bài theo số bài (`# Bài 1:` → `# Bài 14:`), ghép các mục con theo tiền tố số (`1.1`, `1.1.1`, `2.4`, `9.2.1`...). In báo cáo tổng số mục ghép thành công và cảnh báo nếu có mục lệch.
2. **Tách block trong mỗi section:** Nhận diện và tách thành các block theo loại:
   * `definition`: bắt đầu bằng `**Định nghĩa`, `### ...` định nghĩa khái niệm.
   * `theorem`: bắt đầu bằng `**Định lí`, `**Công thức`, `**Quy tắc`, `**Hệ quả`, `**Tính chất`.
   * `example`: bắt đầu bằng `* **Ví dụ` hoặc `**Ví dụ`.
   * `exercise`: mục `### Bài tập về nhà` hoặc `### Kiểm tra 5 phút`.
3. **Điền trường `realLife` cho từng block:**
   * Ưu tiên trích xuất từ callout blockquote (`> **...:**`) hoặc đoạn diễn giải đời thường tương ứng trong `baigiang_doithuong.md` → gắn `"source": "doithuong"`.
   * Với các block mà bản đời thường không có đoạn liên hệ riêng, agent biên soạn thêm **1–3 câu ngắn gọn**, bám sát giọng văn gần gũi dành cho sinh viên CNTT, và **bắt buộc** gắn `"source": "authored"` (giao diện sẽ hiện một badge nhỏ `"Biên soạn bổ sung"` để minh bạch).
4. **Gắn thẻ Smart Wiki (`[[id|label]]`):**
   * Dựa trên danh sách 30–50 thuật ngữ trong `glossary` (kèm `aliases`), chèn `[[id|label]]` vào cả `formalMd`, `everydayMd` và `blocks[].formalMd` / `realLife.md`.
   * **Bảo vệ LaTeX:** Tách tạm mọi đoạn `$...$` và `$$...$$` (và code inline `` `...` ``) trước khi quét tìm thuật ngữ, rồi khôi phục nguyên vẹn sau khi gắn thẻ.
   * **Quy tắc mật độ:** Trong mỗi section (`h2`/`h3`), chỉ gắn thẻ ở **lần xuất hiện đầu tiên** của mỗi thuật ngữ.

---

## 5. Thiết kế Trang Bài Giảng & Smart Wiki

### 5.1. Danh sách bài giảng (`pages/student/lessons.html`)
* Hiển thị 14 bài giảng chia theo 4 cụm chương logic (Xác suất cơ bản: Bài 1–2; Biến ngẫu nhiên & Phân phối: Bài 3–7; Mẫu & Ước lượng: Bài 8–10; Kiểm định & Hồi quy: Bài 11–14).
* Thanh tìm kiếm theo tên bài/từ khóa, bộ lọc theo trạng thái (*Tất cả / Chưa học / Đang học / Đã hoàn thành*), thanh tiến độ tổng khóa học.

### 5.2. Trang chi tiết bài giảng (`pages/student/lesson.html?id=N`)
* **Công tắc chuyển đổi chế độ toàn cục:** Toggle nổi rõ trên thanh công cụ bài giảng: **`📘 Học thuật`** ↔ **`☕ Đời thường`**.
  * Lưu lựa chọn vào `localStorage` (đồng bộ với `settings.html`).
  * Khi chuyển chế độ: **KHÔNG reload trang**; ghi nhận `section.key` đang nằm trong viewport (qua `IntersectionObserver` hoặc vị trí cuộn hiện tại) và **giữ nguyên vị trí đọc tại đúng mục đó** sau khi re-render.
* **Nút "💡 Liên hệ đời thường" ở chế độ Học thuật:**
  * Dưới **MỖI block** (`definition`, `theorem`, `example`, `exercise`) đặt một thành phần gập-mở chuẩn ngữ nghĩa (`<details class="real-life-box">` hoặc `<button aria-expanded="false">` kèm panel) với nhãn **`💡 Liên hệ đời thường`**.
  * Khi mở ra, hiển thị nội dung `block.realLife.md` (có hỗ trợ Smart Wiki + KaTeX). Nếu `source === "authored"`, hiển thị nhãn tinh tế `"Biên soạn bổ sung"`.
  * Có nút nhanh trên toolbar **"Mở tất cả / Thu gọn liên hệ đời thường"** để tiện ôn tập.
* **Điều hướng & Tiến độ:**
  * **Mục lục (TOC) sticky** bên trái (Desktop) / menu gập (Mobile) tự highlight mục đang đọc theo `section.key`.
  * Thanh tiến độ cuộn đọc phía trên cùng + nút **"Đánh dấu đã hoàn thành bài này"** (lưu vào entity `progress`).
  * Nút CTA cuối bài & trên header: **"🎲 Luyện tập Bài N trong Mini Game"** dẫn tới `pages/student/game.html?lesson=N`, và nút **"Bài trước / Bài tiếp"**.
* **Luồng render bắt buộc (chống vỡ KaTeX & HTML):**
  1. Lấy dữ liệu bài theo `id` từ `api.js`.
  2. Parse cú pháp `[[id|label]]` → `<button type="button" class="wiki-term" data-term-id="id">label</button>` (bảo vệ đoạn `$...$` / `$$...$$`).
  3. Chuyển Markdown thành HTML sạch (hỗ trợ heading, list, bảng, blockquote, in đậm/nghiêng) và gắn `id="bai-X-Y-Z"` cho từng section.
  4. Render ra DOM và gọi `renderMathInElement(container, ...)` của KaTeX.
  5. Khởi tạo/gắn sự kiện `WikiGlossary.attach(container)` từ `js/modules/wiki-glossary.js`.
  6. Nếu URL có `#anchor` (ví dụ từ nút *"Xem đầy đủ tại Bài X →"* của Wiki hoặc *"Xem lại mục X.Y"* từ Mini Game), tự động cuộn mượt tới mục đích và chạy hiệu ứng highlight 2 giây.

---

## 6. Thiết kế Mini Game Trắc Nghiệm Roguelike — "Xúc Xắc Tri Thức"

* **Trang giao diện:** `pages/student/game.html`
* **Tách lớp kiến trúc bắt buộc:**
  * `js/games/quiz-engine.js`: **Logic thuần (pure JS, KHÔNG đụng DOM, KHÔNG gọi `window`/`document`)** để có thể chạy test tự động bằng Node.js với seed cố định.
  * `js/games/simulators.js`: Bộ chạy mô phỏng Monte Carlo + PRNG có seed (`mulberry32` hoặc tương đương).
  * `js/games/cards.js`: Định nghĩa thẻ roguelike và bảng `effectHandlers` mở rộng được.
  * `js/pages/student-game.js`: Tầng điều khiển UI, animation, vẽ histogram Canvas/SVG, lưu kết quả qua `api.js`.

### 6.1. Luật chơi một lượt chơi (Run)
* **Thiết lập đầu game:** Sinh viên chọn phạm vi (**Tổng hợp 14 bài** hoặc **Theo 1 bài/chương cụ thể**), có thể nhập seed tùy chọn (hoặc tự sinh seed ngẫu nhiên) để tái lập khi demo OBS.
* **Cấu trúc câu hỏi:** **20 câu trắc nghiệm 4 đáp án (`A`, `B`, `C`, `D`)**, chia thành **4 tầng (mỗi tầng 5 câu)** với độ khó tăng dần (`difficulty` từ 1 → 4; nếu chọn 1 bài ít câu hơn 20 thì lặp có chọn lọc hoặc rút ngắn run tương ứng và thông báo rõ số câu).
* **Mạng sống:** Bắt đầu với **3 mạng (❤️❤️❤️)**. Trả lời sai mất 1 mạng. Hết mạng (0 mạng) hoặc hoàn thành câu 20 → kết thúc run, chuyển sang màn hình tổng kết.
* **Hệ thống Điểm (vừa là điểm xếp hạng vừa là "tiền" mua trợ giúp):**
  * Điểm khởi đầu: **`50` điểm**.
  * Trả lời đúng: **`+10 × hệ số tầng`** (Tầng 1: `×1.0`, Tầng 2: `×1.5`, Tầng 3: `×2.0`, Tầng 4: `×2.5`) **+ thưởng chuỗi đúng (streak)**: `+2` điểm cho mỗi câu đúng liên tiếp trước đó, **tối đa `+10` điểm/câu**.
  * Trả lời sai: `+0` điểm, reset chuỗi đúng về 0, trừ 1 mạng.
  * **Ràng buộc an toàn:** Điểm **không bao giờ âm**. Nếu không đủ điểm hoặc hết lượt trợ giúp, nút trợ giúp phải bị `disabled` kèm tooltip giải thích rõ lý do (*"Không đủ điểm (cần 15đ)"* hoặc *"Đã hết lượt trợ giúp"*).
* **Lượt trợ giúp (Charges) ban đầu:**
  * **Mô phỏng Monte Carlo:** `2` lượt.
  * **Gợi ý Bayes:** `2` lượt.
  * Mỗi lần sử dụng trợ giúp tốn **1 lượt + chi phí điểm** tương ứng.

### 6.2. Trợ giúp 1: Mô phỏng Monte Carlo (Thực nghiệm trong trình duyệt)
* Sinh viên chọn số lần mô phỏng `N` tương ứng với chi phí điểm (đọc từ `gameConfig` để Admin chỉnh được):

| Số lần mô phỏng (`N`) | Chi phí điểm | Ý nghĩa sư phạm |
| :---: | :---: | :--- |
| `10` | `3` điểm | Rất rẻ nhưng kết quả dao động mạnh, dễ nhiễu |
| `50` | `8` điểm | Bắt đầu thấy xu hướng nhưng sai số vẫn đáng kể |
| `200` | `15` điểm | Khá ổn định, gần xác suất lý thuyết |
| `1000` | `25` điểm | Rất sát xác suất thật (Minh họa **Luật số lớn**) |

* **Chạy mô phỏng thật:** Không fake số ngẫu nhiên theo đáp án! `js/games/simulators.js` thực thi đúng phép thử xác suất dựa trên `question.simulation`:
  * Các loại chuẩn hỗ trợ:
    * `dice`: tung `k` xúc xắc, kiểm tra điều kiện tổng/mặt.
    * `coin`: tung `k` đồng xu (có thể lệch xác suất `p`).
    * `urn`: bốc `k` vật từ hộp gồm nhiều loại màu/phế phẩm, có tùy chọn `replacement: true | false` (có hoàn lại / không hoàn lại).
    * `binomial`: mô phỏng $X \sim B(n, p)$, đếm biến cố theo ngưỡng.
    * `poisson`: mô phỏng $X \sim P(\lambda)$.
    * `normal`: mô phỏng $X \sim N(\mu, \sigma^2)$ bằng Box-Muller, đếm tỉ lệ rơi vào khoảng $[a, b]$.
    * `custom`: gọi tên hàm mô phỏng đã đăng ký sẵn trong registry của `simulators.js` (dùng cho bài toán máy móc Bayes, xạ thủ, chìa khóa, hai túi bóng...).
* **Hiển thị kết quả:** Animation chạy nhanh (≤ 600ms, có nút bỏ qua), biểu đồ **histogram / cột tần suất thực nghiệm** vẽ bằng SVG/Canvas, tỉ lệ ước lượng $\hat{p} = \text{số lần xảy ra} / N$, và dòng ghi chú sư phạm: *"N càng lớn, tần suất thực nghiệm càng tiến gần xác suất thật (Luật số lớn)."*
* Với câu hỏi thuần lý thuyết (`simulation: null`), nút Mô phỏng hiển thị trạng thái vô hiệu với nhãn **"Không khả dụng cho câu này"**.

### 6.3. Trợ giúp 2: Gợi ý Bayes (Cập nhật thông tin — Tự loại đáp án)
* **Chi phí:** `10` điểm + `1` lượt Bayes (cấu hình được trong `gameConfig`).
* **Cơ chế bắt buộc:**
  1. Khi kích hoạt, hệ thống mở khóa một **"Manh mối mới (Điều kiện cập nhật)"** lấy từ `question.bayesHint.clue` (ví dụ: *"Biết rằng sản phẩm lấy ra chắc chắn là phế phẩm..."* hoặc *"Biết rằng tổng số chấm là số chẵn..."*).
  2. **Hệ thống TUYỆT ĐỐI KHÔNG tự động loại đáp án thay sinh viên.**
  3. Chế độ **"Gạch bỏ đáp án vô lý"** được bật: sinh viên tự bấm vào nút gạch (toggle) trên các phương án `A/B/C/D` mà mình suy luận là vô lý (**gạch tối đa 2 đáp án**).
  4. Khi sinh viên chốt đáp án cuối cùng:
     * Nếu sinh viên có gạch ít nhất 1 đáp án và **tất cả các đáp án đã gạch đều thuộc `bayesHint.eliminable`** → thưởng huy hiệu/điểm **"🕵️ Thám tử Bayes (+5 điểm)"**.
     * Nếu sinh viên **gạch nhầm đáp án đúng** → hiển thị cảnh báo rõ ràng trong khung giải thích sau câu hỏi để sinh viên rút kinh nghiệm.
  5. Sau khi trả lời, luôn hiển thị phần giải thích cập nhật **Prior → Posterior** (`bayesHint.explanation`, render KaTeX).
* Với câu hỏi không có `bayesHint: null`, nút Gợi ý Bayes hiển thị **"Không khả dụng cho câu này"**.

### 6.4. Yếu tố Roguelike: Rút thẻ trợ giúp sau mỗi 5 câu
* Ngay sau khi hoàn thành **câu 5, câu 10 và câu 15** (nếu còn mạng), hiển thị màn hình **"🃏 Rút thẻ trợ giúp"** với **3 thẻ úp** được bốc ngẫu nhiên theo trọng số (`weight`) từ danh sách thẻ trong `db.json -> cards`. Sinh viên bấm chọn 1 thẻ để lật và nhận hiệu ứng ngay lập tức (2 thẻ còn lại lật mờ để xem mình đã bỏ lỡ gì).
* **Bộ thẻ phiên bản hiện tại (chỉ hồi lượt trợ giúp):**
  1. **Thẻ `+1 lượt Mô phỏng`** (`rarity: "common"`, `weight: 35`) — `effect: { type: "addCharge", payload: { helper: "simulation", amount: 1 } }`
  2. **Thẻ `+1 lượt Gợi ý Bayes`** (`rarity: "common"`, `weight: 35`) — `effect: { type: "addCharge", payload: { helper: "bayes", amount: 1 } }`
  3. **Thẻ `+1 lượt Tự chọn`** (`rarity: "uncommon"`, `weight: 20`) — `effect: { type: "addChargeChoice", payload: { amount: 1 } }` (cho SV chọn cộng vào Mô phỏng hoặc Bayes)
  4. **Thẻ `Hồi đầy lượt trợ giúp`** (`rarity: "rare"`, `weight: 10`) — `effect: { type: "refillAllCharges", payload: {} }`
* **Kiến trúc mở rộng bắt buộc:**
  * Mỗi thẻ tuân theo schema `{ id, name, description, rarity, weight, effect: { type, payload } }`.
  * `quiz-engine.js` áp dụng hiệu ứng qua bảng dispatch **`effectHandlers[card.effect.type](state, card.effect.payload)`** để dễ dàng mở rộng sau này.
  * Ghi chú vào mục Backlog trong `README.md` (chưa cần code ở MVP): thẻ hồi mạng, thẻ giảm 50% giá mô phỏng, thẻ nhân đôi điểm tầng tới, thẻ bảo vệ chuỗi đúng.

### 6.5. Phản hồi sau mỗi câu & Lưu kết quả (`gameRuns`)
* Sau khi chọn đáp án, hiển thị panel phản hồi gồm:
  * Đúng/Sai + chi tiết điểm cộng (điểm gốc × hệ số tầng + streak + thưởng Thám tử Bayes nếu có).
  * Lời giải ngắn gọn (render KaTeX).
  * Liên hệ đời thường ngắn (nếu câu có liên hệ).
  * Link **"📖 Xem lại mục X.Y trong bài giảng →"** mở thẳng `lesson.html?id=X#bai-X-Y`.
* Khi kết thúc run, lưu bản ghi vào entity **`gameRuns`** trong `db.json` / LocalStorage: `userId`, `scope`, `seed`, `score`, `correctCount`, `totalQuestions`, `helpersUsed`, `cardsDrawn`, `wrongQuestionIds`, `durationSec`, `createdAt`.
* Dữ liệu `gameRuns` được dùng trực tiếp cho: **Dashboard Sinh viên** (lịch sử chơi + phân tích chương yếu), **Bảng xếp hạng (`leaderboard.html`)**, và **Phân tích lớp của Giảng viên (`teacher-class-analysis.html`)**.

### 6.6. Schema câu hỏi (`quizQuestions`) & Kiểm chứng tự động
```json
{
  "id": "q-2-4-01",
  "lessonId": 2,
  "sectionKey": "2.4",
  "difficulty": 2,
  "stem": "Một nhà máy có 3 máy $B_1, B_2, B_3$ sản xuất lần lượt $30\\%, 45\\%, 25\\%$ sản lượng với tỷ lệ phế phẩm $2\\%, 3\\%, 2\\%$. Chọn ngẫu nhiên 1 sản phẩm, xác suất nó là phế phẩm là bao nhiêu?",
  "options": [
    { "id": "A", "text": "$0,0185$" },
    { "id": "B", "text": "$0,0245$" },
    { "id": "C", "text": "$0,0310$" },
    { "id": "D", "text": "$0,0700$" }
  ],
  "answer": "B",
  "solution": "Áp dụng công thức xác suất đầy đủ: $P(A) = 0,3\\cdot 0,02 + 0,45\\cdot 0,03 + 0,25\\cdot 0,02 = 0,006 + 0,0135 + 0,005 = 0,0245$.",
  "realLife": "Giống như tính tỷ lệ đơn hàng giao lỗi chung của cả sàn TMĐT từ 3 đơn vị vận chuyển khác nhau.",
  "simulation": {
    "type": "custom",
    "params": { "fn": "factoryDefect", "shares": [0.3, 0.45, 0.25], "defectRates": [0.02, 0.03, 0.02] },
    "event": "isDefect",
    "expected": 0.0245
  },
  "bayesHint": {
    "clue": "Tỷ lệ phế phẩm của cả 3 máy đều nằm trong khoảng $2\\%$ đến $3\\%$, nên tỷ lệ chung của toàn nhà máy không thể thấp hơn $2\\%$ hay vượt quá $3\\%$.",
    "eliminable": ["A", "C", "D"],
    "explanation": "Trung bình có trọng số luôn bị chặn giữa giá trị nhỏ nhất ($0,02$) và lớn nhất ($0,03$), từ đó loại nhanh $A, C, D$."
  },
  "status": "active"
}
```
* **Yêu cầu ngân hàng câu hỏi seed ban đầu:**
  * Tối thiểu **60 câu hỏi** (`≥ 4 câu/bài` phủ đủ 14 bài), bám sát các ví dụ và bài tập có thật trong `baigiang.md` / `baigiang_doithuong.md`.
  * **Mỗi câu bắt buộc có ít nhất một trong hai trường `simulation` hoặc `bayesHint`**; tối thiểu **40% tổng số câu (≥ 24 câu)** có `bayesHint` đầy đủ (`clue`, `eliminable`, `explanation`).
  * **Kiểm chứng toán học tự động (`scripts/verify-quiz.mjs`):** Viết script Node chạy kiểm tra toàn bộ `quizQuestions`:
    1. Kiểm tra đủ schema, đáp án nằm trong `options`, `eliminable` không chứa đáp án đúng (`answer`), `lessonId` từ 1–14.
    2. Với mọi câu có `simulation !== null`: chạy mô phỏng **100.000 lần** với seed cố định, so sánh kết quả thực nghiệm với `simulation.expected`; nếu sai lệch **`> 0.01`** thì báo lỗi và thoát với exit code khác 0.

---

## 7. Bảng kiểm kê màn hình & Dữ liệu hệ thống

Chọn lọc và mở rộng hợp lý từ `docs/source/detai.md` để mọi tính năng gắn chặt với hệ thống Bài giảng 2 chế độ, Smart Wiki và Mini Game Roguelike.

### 7.1. Bảng kiểm kê màn hình đầy đủ

| Vai trò | Tệp giao diện | CRUD / Trạng thái | Chức năng chính | SV phụ trách |
| :--- | :--- | :---: | :--- | :---: |
| **Chung** | `index.html` | R | Trang chủ giới thiệu StatLens Learn, điểm nhấn 2 chế độ bài giảng, biểu đồ mẫu, CTA chơi thử | SV1 |
| **Chung** | `pages/auth/login.html` | R | Đăng nhập mock theo vai trò (SV/GV/Admin), có nút chọn tài khoản demo nhanh | SV3 |
| **Chung** | `pages/auth/register.html` | C | Đăng ký tài khoản sinh viên mới, kiểm tra hợp lệ biểu mẫu | SV3 |
| **Chung** | `pages/auth/forgot-password.html` | U | Khôi phục mật khẩu mô phỏng (validation + thông báo trạng thái) | SV3 |
| **Chung** | `pages/common/profile.html` | R/U | Hồ sơ cá nhân, đổi tên/avatar/mật khẩu | SV3 |
| **Chung** | `pages/common/settings.html` | R/U | Cài đặt chế độ bài giảng mặc định (Học thuật/Đời thường), giao diện Sáng/Tối, tốc độ animation game | SV3 |
| **Chung** | `pages/common/notifications.html` | R/U | Danh sách thông báo (bài mới, điểm chấm, kỷ lục game), đánh dấu đã đọc | SV3 |
| **Chung** | `pages/common/403.html`, `404.html` | R | Trang báo lỗi phân quyền & không tìm thấy trang, có nút quay về đúng vai trò | SV3 |
| **Khách** | `pages/visitor/distribution-preview.html` | R | Xem thử biểu đồ phân phối Chuẩn & Nhị thức tương tác (kéo thanh trượt) | SV1 |
| **Khách** | `pages/visitor/lesson-preview.html` | R | Đọc thử **Bài 1** đầy đủ công tắc Học thuật/Đời thường + nút Liên hệ đời thường + Smart Wiki | SV1 |
| **Khách** | `pages/visitor/topic-feedback.html` | C/R | Góp ý chủ đề XSTK / ví dụ đời thường muốn bổ sung (có validation) | SV1 |
| **Khách** | `pages/student/game.html?mode=demo` | R | Chơi thử mini game **5 câu** (không lưu `gameRuns`), kèm lời mời đăng nhập để chơi đủ 20 câu | SV1 |
| **Sinh viên** | `pages/student/dashboard.html` | R | Tổng quan tiến độ 14 bài, lịch sử `gameRuns`, biểu đồ chương yếu dựa trên câu sai nhiều | SV1 |
| **Sinh viên** | `pages/student/lessons.html` | R | Danh mục 14 bài giảng theo 4 cụm chương, tìm kiếm, lọc trạng thái đã học | SV1 |
| **Sinh viên** | `pages/student/lesson.html` | R/U | Trang học chi tiết 2 chế độ + nút Liên hệ đời thường + Smart Wiki + đánh dấu đã học | SV1 |
| **Sinh viên** | `pages/student/glossary.html` | R | Từ điển XSTK A–Z (30–50 thuật ngữ), tìm kiếm realtime, lọc theo Bài 1–14, liên kết chéo | SV1 |
| **Sinh viên** | `pages/student/game.html` | C/R | Mini game Roguelike "Xúc Xắc Tri Thức" (20 câu, Monte Carlo, Bayes, Rút thẻ) | SV1 |
| **Sinh viên** | `pages/student/leaderboard.html` | R | Bảng xếp hạng lớp theo điểm cao nhất / tổng điểm / chuỗi đúng (lọc theo phạm vi) | SV1 |
| **Sinh viên** | `pages/student/distribution-explorer.html` | C/R/U | Biểu đồ phân phối tương tác SVG/Canvas (Chuẩn, Nhị thức, Poisson, Student), tô diện tích xác suất | SV3 |
| **Sinh viên** | `pages/student/stats-calculator.html` | C/R/U | Máy tính thống kê (trung bình, phương sai, khoảng tin cậy, z/t-score) kèm giải thích từng bước & lưu lịch sử | SV1 |
| **Sinh viên** | `pages/student/hypothesis-test.html` | C/R/U | Làm bài kiểm định giả thuyết 5 bước chuẩn Bài 11–12, tính p-value & miền bác bỏ, nộp bài | SV2 |
| **Sinh viên** | `pages/student/formula-reference.html` | R | Thẻ Flashcard công thức + bảng tra phân phối ($z, t, \chi^2$) | SV1 |
| **Giảng viên** | `pages/teacher/dashboard.html` | R | Tổng quan lớp học, tỷ lệ hoàn thành 14 bài, hoạt động game & bài nộp chờ chấm | SV2 |
| **Giảng viên** | `pages/teacher/lesson-editor.html` | R/U | Biên tập nội dung `formalMd`, `everydayMd` và `realLife` từng block; xem trước ngay cả 2 chế độ | SV2 |
| **Giảng viên** | `pages/teacher/glossary-manager.html` | C/R/U/D | Quản lý thuật ngữ Smart Wiki (thêm/sửa/vô hiệu hóa, liên kết `relatedIds`, `anchorId`) | SV2 |
| **Giảng viên** | `pages/teacher/quiz-bank.html` | C/R/U/D | Quản lý ngân hàng câu hỏi mini game, form cấu hình `simulation` & `bayesHint`, nút **"Chạy thử mô phỏng"**, validation chặt | SV2 |
| **Giảng viên** | `pages/teacher/dataset-builder.html` | C/R/U/D | Tạo/sửa/lưu trữ bộ dữ liệu mẫu cho máy tính thống kê và bài tập | SV2 |
| **Giảng viên** | `pages/teacher/exercise-build.html` | C/R/U/D | Xây bài tập ước lượng/kiểm định kèm đáp án từng bước và trạng thái hoạt động/vô hiệu hóa | SV2 |
| **Giảng viên** | `pages/teacher/grading.html` | R/U | Xem bài nộp sinh viên, chấm điểm, nhận xét cách suy luận (Đang chờ / Đạt / Chưa đạt) | SV2 |
| **Giảng viên** | `pages/teacher/class-analysis.html` | R | Báo cáo năng lực lớp theo 14 bài, top câu sai nhiều nhất từ `gameRuns`, tỷ lệ dùng trợ giúp Mô phỏng/Bayes | SV2 |
| **Quản trị viên** | `pages/admin/dashboard.html` | R | Tổng quan hệ thống (tài khoản, bài giảng, câu hỏi, lượt chơi, phản hồi khách) | SV3 |
| **Quản trị viên** | `pages/admin/user-management.html` | C/R/U/D | Quản lý tài khoản SV/GV/Admin, phân quyền, kích hoạt/vô hiệu hóa | SV3 |
| **Quản trị viên** | `pages/admin/distribution-config.html` | C/R/U | Cấu hình danh mục phân phối, tham số mặc định, chương trình học | SV3 |
| **Quản trị viên** | `pages/admin/game-config.html` | R/U | Cấu hình thông số mini game: chi phí mô phỏng (10/50/200/1000), giá Bayes, số lượt ban đầu, số mạng, danh sách thẻ & trọng số | SV3 |

### 7.2. Danh sách Entity trong `db.json`
`users`, `courses`, `chapters`, `lessons`, `glossary`, `progress`, `quizQuestions`, `gameRuns`, `cards`, `gameConfig`, `distributions`, `datasets`, `calculations`, `exercises`, `submissions`, `notifications`, `feedback`, `aiTutorLogs`.

### 7.3. Tính năng AI mở rộng (Tùy chọn — CHỈ làm sau khi xong MVP)
* Nếu còn thời gian sau M4, bổ sung mô phỏng bằng quy tắc JS (không cần API key thật) theo đúng luồng `Input → Validation → Processing → Result → Explanation → Accept/Edit/Reject → Save` kèm trạng thái thất bại:
  1. **Gợi ý phân phối phù hợp** (nhập mô tả biến → gợi ý Nhị thức/Siêu bội/Poisson/Chuẩn/Student).
  2. **Diễn giải p-value đời thường** (nhập p-value và $\alpha$ → giải thích kết luận bác bỏ/không bác bỏ $H_0$).

---

## 8. Cấu trúc thư mục dự án

Tuân theo mục 20 của `docs/source/detai.md` và mở rộng cho pipeline bài giảng, Smart Wiki và Mini Game:

```text
statlens-learn/
├── README.md
├── MASTER_PROMPT.md
├── index.html
├── db.json                          # Mock API (JSON Server + nguồn seed LocalStorage)
├── data/
│   ├── lessons.json                 # Sinh tự động bởi scripts/build-lessons.mjs
│   └── quiz-seed.json               # Ngân hàng ≥60 câu hỏi nguồn (merge vào db.json)
├── scripts/
│   ├── build-lessons.mjs            # Parse 2 file bài giảng -> data/lessons.json + db.json
│   └── verify-quiz.mjs              # Kiểm tra schema + mô phỏng 100k lần xác minh đáp án
├── docs/
│   ├── source/                      # 4 tệp nguồn bất biến (KHÔNG sửa)
│   ├── project-proposal.md
│   ├── screen-list.md               # Bảng kiểm kê cập nhật tiến độ từng màn hình
│   ├── team-assignment.md
│   └── ai-usage-report.md
├── design/
│   ├── figma-link.txt
│   └── mockups/
├── assets/
│   ├── images/
│   └── icons/
├── css/
│   ├── tokens.css                   # Design tokens (màu, chữ, khoảng cách, sáng/tối)
│   ├── style.css                    # Layout chung, component cơ bản, trạng thái UI
│   ├── responsive.css               # Breakpoints Desktop/Tablet/Mobile
│   ├── wiki-glossary.css            # .wiki-term, .wiki-popover, .wiki-drawer, .wiki-bottom-sheet
│   └── game.css                     # Giao diện mini game, thẻ roguelike, histogram mô phỏng
├── pages/
│   ├── auth/                        # login, register, forgot-password
│   ├── common/                      # profile, settings, notifications, 403, 404
│   ├── visitor/                     # distribution-preview, lesson-preview, topic-feedback
│   ├── student/                     # dashboard, lessons, lesson, glossary, game, leaderboard,
│   │                                # distribution-explorer, stats-calculator, hypothesis-test, formula-reference
│   ├── teacher/                     # dashboard, lesson-editor, glossary-manager, quiz-bank,
│   │                                # dataset-builder, exercise-build, grading, class-analysis
│   └── admin/                       # dashboard, user-management, distribution-config, game-config
└── js/
    ├── main.js                      # Khởi tạo chung (theme, nav, guard vai trò)
    ├── api.js                       # Adapter JSON Server + fallback LocalStorage
    ├── auth.js                      # Phiên đăng nhập mock & phân quyền
    ├── ui.js                        # Toast, modal, skeleton, empty/error states
    ├── modules/
    │   ├── wiki-glossary.js         # Module Smart Wiki 2 lớp + chống tràn viewport
    │   ├── lesson-renderer.js       # Parse [[id|label]], Markdown, KaTeX, toggle 2 chế độ
    │   ├── distribution.js          # Vẽ SVG/Canvas phân phối xác suất
    │   └── calculator.js            # Máy tính thống kê & kiểm định từng bước
    ├── games/
    │   ├── quiz-engine.js           # Logic thuần mini game (không đụng DOM)
    │   ├── simulators.js            # PRNG có seed + bộ mô phỏng Monte Carlo
    │   └── cards.js                 # Định nghĩa thẻ & bảng effectHandlers mở rộng
    └── pages/                       # Script điều khiển riêng cho từng trang HTML
```

---

## 9. Thứ tự triển khai theo Milestone & Phân công nhóm

Thực hiện lần lượt từng mốc; kiểm tra xong mốc hiện tại mới chuyển sang mốc kế tiếp:

* **M0 — Nền tảng & Design System:**
  * Tạo `css/tokens.css`, `css/style.css`, `css/responsive.css` (sáng/tối, typography, card, table, form, toast, skeleton, empty/error states).
  * Tạo `js/api.js` (JSON Server + LocalStorage fallback), `js/auth.js`, `js/ui.js`, `js/main.js` (header/sidebar điều hướng theo vai trò).
  * Tạo `index.html`, các trang `pages/auth/*` và `pages/common/*`.
* **M1 — Pipeline Bài giảng 2 chế độ + Smart Wiki + Từ điển:**
  * Biên soạn 30–50 thuật ngữ `glossary` trong `db.json`.
  * Viết và chạy `scripts/build-lessons.mjs` → sinh `data/lessons.json` và cập nhật `db.json`.
  * Xây dựng `css/wiki-glossary.css`, `js/modules/wiki-glossary.js`, `js/modules/lesson-renderer.js`.
  * Hoàn thiện `pages/student/lessons.html`, `pages/student/lesson.html`, `pages/student/glossary.html`, `pages/visitor/lesson-preview.html`.
* **M2 — Mini Game Roguelike "Xúc Xắc Tri Thức" & Kiểm chứng câu hỏi:**
  * Xây dựng `js/games/simulators.js`, `js/games/cards.js`, `js/games/quiz-engine.js` (thuần logic, viết script test nhanh bằng Node với seed cố định).
  * Tạo ≥ 60 câu hỏi `quizQuestions` (≥ 4 câu/bài, ≥ 40% có `bayesHint`) và chạy `node scripts/verify-quiz.mjs` đến khi pass 100%.
  * Xây dựng `css/game.css`, `pages/student/game.html` (cả chế độ thường 20 câu và chế độ khách demo 5 câu), `pages/student/leaderboard.html`.
* **M3 — Các màn hình Sinh viên, Giảng viên & Quản trị viên còn lại:**
  * Sinh viên: `dashboard.html`, `distribution-explorer.html`, `stats-calculator.html`, `hypothesis-test.html`, `formula-reference.html`; Khách: `distribution-preview.html`, `topic-feedback.html`.
  * Giảng viên: `dashboard.html`, `lesson-editor.html`, `glossary-manager.html`, `quiz-bank.html` (kèm nút Chạy thử mô phỏng), `dataset-builder.html`, `exercise-build.html`, `grading.html`, `class-analysis.html`.
  * Quản trị viên: `dashboard.html`, `user-management.html`, `distribution-config.html`, `game-config.html`.
* **M4 — Hoàn thiện, Kiểm thử & Tài liệu nộp bài:**
  * Rà soát responsive (375px, 768px, 1440px), bàn phím/a11y, mọi trạng thái Loading/Empty/Error.
  * Cập nhật `README.md`, `docs/screen-list.md`, `docs/team-assignment.md`, `docs/project-proposal.md`, `docs/ai-usage-report.md`.
  * Kiểm tra chạy tốt ở cả 2 chế độ: `npx json-server db.json` + Live Server, và mở tĩnh (GitHub Pages fallback LocalStorage).

### Gợi ý phân công nhóm 3 sinh viên (theo Mục 15 `detai.md`)
* **SV1:** Khách + Sinh viên cốt lõi (Trang chủ, Bài giảng 2 chế độ, Smart Wiki, Từ điển, Mini game UI, Leaderboard, Stats Calculator, Formula Reference).
* **SV2:** Giảng viên + Dữ liệu (Lesson Editor, Glossary Manager, Quiz Bank, Dataset Builder, Exercise Build, Grading, Class Analysis, Hypothesis Testing, kiểm chứng `quizQuestions`).
* **SV3:** Quản trị viên + Hạ tầng chung (Design System, Layout/Nav, Auth/Common pages, `api.js`, Distribution Explorer SVG/Canvas, Admin Dashboard/Users/Distribution Config/Game Config, QA & phát hành).

---

## 10. Definition of Done (Tiêu chí hoàn thành) & Kiểm thử

### 10.1. Checklist bắt buộc cho mỗi màn hình (theo Mục 7 `detai.md`)
- [ ] HTML ngữ nghĩa chuẩn, không lỗi cấu trúc thẻ.
- [ ] CSS tách file hoàn chỉnh, **không CSS inline**, responsive tốt trên Desktop/Tablet/Mobile, hỗ trợ Sáng/Tối.
- [ ] Tương tác JavaScript hoạt động thật, không dùng dữ liệu cứng trong HTML.
- [ ] Kiểm tra hợp lệ (validation) đầy đủ cho mọi biểu mẫu, báo lỗi rõ bằng tiếng Việt.
- [ ] Đọc/ghi qua `js/api.js` (chạy được cả JSON Server lẫn LocalStorage fallback).
- [ ] Đủ trạng thái Đang tải / Rỗng / Lỗi / Thành công.
- [ ] Hỗ trợ bàn phím cơ bản (`Tab`, `Enter`, `Esc`) và `aria-*` cần thiết.
- [ ] Đã cập nhật trạng thái trong `docs/screen-list.md`.

### 10.2. Tiêu chí kiểm thử đặc thù của StatLens Learn
1. **Pipeline bài giảng:** Chạy `node scripts/build-lessons.mjs` thành công (exit code 0), log rõ tổng số mục ghép cặp của cả 14 bài và không có lỗi nghiêm trọng.
2. **Chuyển chế độ bài giảng:** Chuyển giữa `Học thuật` ↔ `Đời thường` không reload trang và giữ nguyên vị trí cuộn đúng mục đang đọc; mọi block ở chế độ Học thuật đều có nút gập-mở `💡 Liên hệ đời thường`; công thức KaTeX render sạch không hiện mã thô lỗi.
3. **Smart Wiki:** Hover (Desktop) hiện Popover không tràn mép màn hình; Click mở Side Drawer; Mobile mở Bottom Sheet; đóng được bằng `×`/backdrop/`Esc`; không làm hỏng công thức KaTeX; mỗi mục chỉ gạch chân lần xuất hiện đầu tiên của từng thuật ngữ.
4. **Xác minh ngân hàng câu hỏi:** Chạy `node scripts/verify-quiz.mjs` pass 100% (schema hợp lệ, ≥ 60 câu, ≥ 4 câu/bài, ≥ 40% có `bayesHint`, sai lệch mô phỏng 100k lần ≤ `0.01`).
5. **Kiểm thử logic `quiz-engine.js` bằng seed cố định:**
   * Điểm không bao giờ âm; đủ điều kiện mới bấm được trợ giúp.
   * Dùng Mô phỏng trừ đúng `1` lượt và đúng chi phí (`3/8/15/25`); dùng Bayes trừ đúng `1` lượt và `10` điểm, không tự loại đáp án, thưởng `+5` khi gạch đúng các phương án thuộc `eliminable`.
   * Màn hình Rút thẻ xuất hiện đúng sau câu **5, 10, 15**; chọn thẻ cộng lượt đúng theo `effectHandlers`.
   * Trả lời sai trừ 1 mạng; hết 3 mạng kết thúc run ngay và lưu `gameRuns`.
6. **Quy trình Git (khi làm việc trên repo):** Nhánh `main` / `dev` / `feature/<ten-tinh-nang>`; commit theo chuẩn **Conventional Commit** (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`), không dùng các thông điệp chung chung như `update`, `done`, `final`.

---

## 11. Những điều TUYỆT ĐỐI KHÔNG LÀM

1. **KHÔNG dùng framework/thư viện UI** (React, Vue, Angular, Svelte, Next.js, Tailwind, Bootstrap, jQuery...). Chỉ dùng HTML, CSS, JavaScript ES Modules thuần + KaTeX CDN.
2. **KHÔNG sửa, xóa hoặc import code/tài sản** từ `project/statlens-site/`, `project/statlens-demos/` hay `project/main/`. Toàn bộ dự án này phải tự chủ 100% trong thư mục `project/statlens-learn/`.
3. **KHÔNG dùng Regex tìm-và-thay-thế thô trên chuỗi HTML đã render** để gắn thẻ Wiki (gây hỏng thẻ HTML và công thức KaTeX). Bắt buộc dùng cú pháp `[[id|label]]` trong dữ liệu nguồn trước khi render.
4. **KHÔNG bịa đặt ví dụ/định nghĩa ngoài tài liệu nguồn mà không đánh dấu.** Nếu bổ sung câu liên hệ đời thường cho block chưa có trong `baigiang_doithuong.md`, bắt buộc đánh dấu `source: "authored"`.
5. **KHÔNG tự động gạch bỏ hay ẩn đáp án thay sinh viên** khi kích hoạt trợ giúp **Gợi ý Bayes**. Hệ thống chỉ cung cấp manh mối cập nhật; sinh viên phải tự suy luận và bấm gạch bỏ đáp án vô lý.
6. **KHÔNG fake kết quả mô phỏng Monte Carlo** bằng cách thiên vị theo đáp án đúng. Mọi lần chạy mô phỏng phải mô phỏng đúng phép thử xác suất bằng PRNG.
7. **KHÔNG viết CSS inline** trong các tệp HTML (trừ các thuộc tính tọa độ động tối thiểu do JS tính toán như vị trí Popover hoặc chiều rộng thanh tiến độ).

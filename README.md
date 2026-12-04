# StatLens Learn — Website Hỗ Trợ Học Tập Xác Suất Thống Kê (Phong Cách Đời Thường + Mini Game Roguelike)

Project độc lập (tách riêng hoàn toàn khỏi `project/statlens-site` và `project/statlens-demos`), phục vụ đồ án môn **Phát triển ứng dụng Web cơ bản – CSE122 (BTL-25: StatLens)**.

## Điểm nổi bật của bản thiết kế này
- **Bài giảng 2 chế độ + Smart Wiki**: Chuyển đổi tức thì giữa bản **Học thuật** và bản **Đời thường** (giữ nguyên vị trí đọc), kèm nút **💡 Liên hệ đời thường** dưới mỗi định nghĩa/định lí/ví dụ/bài tập và hệ thống chú giải thuật ngữ 2 lớp (Hover/Click/Drawer/Bottom Sheet).
- **Mini game trắc nghiệm Roguelike ("Xúc Xắc Tri Thức")**: 20 câu / 4 tầng, 3 mạng, tích hợp trợ giúp **Mô phỏng Monte Carlo** (càng nhiều lần mô phỏng càng sát xác suất thật nhưng tốn nhiều điểm hơn), **Gợi ý Bayes** (cập nhật manh mối để sinh viên tự gạch bỏ đáp án vô lý), và **Rút thẻ trợ giúp** sau mỗi 5 câu.
- **Đầy đủ 4 vai trò** theo đề tài BTL-25: Khách, Sinh viên, Giảng viên, Quản trị viên.

## Cách sử dụng Master Prompt
1. Mở một cuộc trò chuyện với coding agent mới, đặt thư mục làm việc là `project/statlens-learn/`.
2. Đưa nội dung file [`MASTER_PROMPT.md`](./MASTER_PROMPT.md) làm chỉ dẫn đầu vào (hoặc yêu cầu agent đọc trực tiếp `MASTER_PROMPT.md` và các file trong `docs/source/`).
3. Yêu cầu agent thực hiện lần lượt theo từng mốc `M0 → M1 → M2 → M3 → M4` được quy định trong `MASTER_PROMPT.md`.

## Danh sách tài liệu nguồn (`docs/source/`)
| Tệp | Vai trò |
| :--- | :--- |
| `docs/source/detai.md` | Đặc tả chính thức BTL-25 StatLens (CSE122): vai trò, bảng kiểm kê màn hình, entity, thang điểm, quy trình Git & video OBS. |
| `docs/source/baigiang.md` | 14 bài giảng Xác suất Thống kê bản **học thuật** chuẩn giáo trình (1.054 dòng). |
| `docs/source/baigiang_doithuong.md` | 14 bài giảng Xác suất Thống kê bản **đời thường dễ hiểu** (1.215 dòng). |
| `docs/source/wikiGlossaryMP.md` | Đặc tả kỹ thuật & UX/UI cho hệ thống **Smart Wiki & Glossary** (2 lớp, cú pháp `[[id|label]]`, chống lỗi LaTeX). |

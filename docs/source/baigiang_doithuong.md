# XÁC SUẤT THỐNG KÊ — BẢN ĐỜI THƯỜNG DỄ HIỂU
**Khoa CNTT - Đại học Thủy Lợi**  
**Bộ môn Toán**

---

## Làm quen với môn học: Xác suất Thống kê có gì mà phải học?

Nghe tên **"Xác suất Thống kê"** có vẻ hàn lâm, nhưng thực ra ngày nào bạn cũng đang dùng nó trong vô thức:
* Sáng ra nhìn trời âm u, bạn nhẩm: *"Khả năng cao là mưa, mang áo mưa cho chắc"* → Đó là **Xác suất**.
* Lướt Shopee định mua cái tai nghe, thấy 4.9 sao với 2.000 lượt đánh giá nên quyết định chốt đơn → Đó là **Thống kê**.

Nói một cách ngắn gọn:
* **Xác suất thống kê** là bộ môn giúp ta tìm ra **quy luật ẩn sau những thứ tưởng chừng hoàn toàn ngẫu nhiên**.
* Với dân kỹ thuật và CNTT, đây là "vũ khí" cực kỳ quan trọng để ra quyết định dựa trên dữ liệu thực tế — từ chuyện test xem giao diện web mới có hút khách hơn giao diện cũ không (A/B Testing), lọc tin nhắn rác (Spam Filter), cho đến huấn luyện các mô hình AI/Machine Learning.

### Giáo trình & Tài liệu tham khảo
* **Sách gối đầu giường:** *Xác suất và thống kê dành cho kỹ sư và các nhà khoa học*, Trường ĐHTL, 2010, tái bản lần thứ nhất có chỉnh sửa bổ sung (có sẵn trên thư viện trường).
* **Đọc thêm để luyện tay:**
  * Nguyễn Hữu Bảo, *Xác suất thống kê*, Nxb Xây Dựng, 2004.
  * Đặng Hùng Thắng, *Bài tập xác suất*, NXB Giáo dục, tái bản lần 7 (2007).

### Luật chơi để qua môn nhẹ nhàng
* **Thời lượng:** 30 tiết lý thuyết + 15 tiết bài tập.
* **Cách tính điểm học phần:**
  $$\text{Điểm học phần} = \text{Điểm thi cuối kỳ} \times 60\% + \text{Điểm quá trình} \times 40\%$$
* **Cơ cấu điểm quá trình:**
  $$\text{Điểm quá trình} = 40\% \text{ kiểm tra giữa kỳ (1 bài)} + 30\% \text{ chuyên cần} + 30\% \text{ bài tập}$$
* **Lưu ý sống còn:**
  * Cúp 1 buổi bài tập = bay luôn $1.0$ điểm chuyên cần.
  * Nghỉ quá $20\%$ tổng số tiết = cấm thi, hẹn gặp lại kỳ sau!

---

# Bài 1: XÁC SUẤT CỦA BIẾN CỐ

## 1.1. Biến cố và các phép toán của biến cố

### 1.1.1. Phép thử & Không gian mẫu
Trong đời sống, có rất nhiều hành động mà ta **không biết chắc kết quả trước khi làm**, nhưng lại liệt kê được hết các tình huống có thể xảy ra.

* **Phép thử:** Là một hành động/thí nghiệm mang tính ngẫu nhiên (chưa làm thì chưa biết kết quả, nhưng biết trước các khả năng có thể rơi vào).
* **Không gian mẫu ($\Omega$):** Là "bản đồ" chứa **tất cả** các kết quả có thể xảy ra của phép thử đó.
  * Mỗi kết quả riêng lẻ gọi là một *điểm mẫu*.
  * Số lượng tất cả các kết quả ký hiệu là $|\Omega|$.

> **Liên hệ đời thường:** Bạn mở app đặt đồ ăn và bấm nút "Ăn gì hôm nay?" (quay random 5 quán quanh trường). Hành động bấm nút là **phép thử**, danh sách 5 quán là **không gian mẫu** $\Omega$ ($|\Omega| = 5$), và mỗi quán là một **điểm mẫu**.

**Ví dụ:**
* **Ví dụ 1:** Tung một đồng xu xem sấp hay ngửa.
  * Phép thử: Tung 1 đồng xu.
  * Không gian mẫu: $\Omega = \{S, N\} \Rightarrow |\Omega| = 2$.
* **Ví dụ 2:** Tung cùng lúc 2 con xúc xắc (chơi cờ cá ngựa chẳng hạn).
  * Phép thử: Tung đồng thời 2 con xúc xắc.
  * Không gian mẫu: $\Omega = \{(x, y) \mid x = 1, 2, \dots, 6; y = 1, 2, \dots, 6\} = \{(1,1); (1,2); \dots; (6,6)\} \Rightarrow |\Omega| = 36$.
* **Thử nghĩ nhanh:** Rút ngẫu nhiên 3 lá bài từ bộ bài Tây 52 lá. Hỏi $|\Omega| = ?$

### 1.1.2. Biến cố
* **Biến cố** đơn giản là một **sự kiện/kết quả mà bạn đang quan tâm** trong phép thử đó. Về mặt toán học, nó là một tập con của không gian mẫu $\Omega$.
* Thường đặt tên bằng chữ in hoa: $A, B, C, A_1, A_2, \dots$
* Số kết quả làm cho biến cố $A$ xảy ra ký hiệu là $|A|$.

**Vài khái niệm hay gặp:**
* **Biến cố chắc chắn ($\Omega$):** Kiểu gì cũng xảy ra ($100\%$), ví dụ: tung xúc xắc ra số chấm từ 1 đến 6.
* **Biến cố không thể ($\emptyset$):** Không bao giờ xảy ra ($0\%$), ví dụ: tung 1 con xúc xắc bình thường mà ra mặt 7 chấm.
* **Biến cố sơ cấp:** Là biến cố "nhỏ nhất", không thể tách nhỏ hơn nữa (chỉ gồm 1 điểm mẫu).
* **Hai biến cố độc lập:** "Chuyện nhà ai nấy lo" — biến cố này xảy ra hay không chẳng ảnh hưởng gì đến khả năng xảy ra của biến cố kia (ví dụ: bạn tung đồng xu ở Hà Nội và bạn của bạn tung xúc xắc ở TP.HCM).

### Các phép toán biến cố (Dịch sang tiếng Việt đời thường)
* **Hợp ($A \cup B$):** Có nghĩa là **"HOẶC"** — $A$ xảy ra, hoặc $B$ xảy ra, hoặc cả hai cùng xảy ra (ít nhất một trong hai).
* **Giao ($A \cap B$ hay viết gọn $AB$):** Có nghĩa là **"VÀ"** — cả $A$ và $B$ phải **cùng lúc** xảy ra.
* **Biến cố đối ($\overline{A}$):** Có nghĩa là **"KHÔNG"** — $A$ không xảy ra (ví dụ: $A$ là "qua môn", thì $\overline{A}$ là "học lại").
* **Hai biến cố xung khắc ($A \cap B = \emptyset$):** "Không đội trời chung" — hai biến cố này không thể cùng xảy ra một lúc (ví dụ: tung 1 đồng xu không thể vừa ra Sấp vừa ra Ngửa).

**Định lí De Morgan (Mẹo đảo ngược "Và" thành "Hoặc" và ngược lại):**
* Với 2 biến cố:
  $$\overline{A \cup B} = \overline{A} \cap \overline{B}; \quad \overline{A \cap B} = \overline{A} \cup \overline{B}$$
  *(Nói nôm na: Phủ định của "ít nhất một đứa đi học" là "cả hai đứa đều nghỉ". Phủ định của "cả hai cùng qua môn" là "ít nhất một đứa tạch".)*
* Với $n$ biến cố:
  $$\overline{A_1 \cup A_2 \cup \dots \cup A_n} = \overline{A_1} \cap \overline{A_2} \cap \dots \cap \overline{A_n}$$
  $$\overline{A_1 \cap A_2 \cap \dots \cap A_n} = \overline{A_1} \cup \overline{A_2} \cup \dots \cup \overline{A_n}$$

**Ví dụ 3:** Ba xạ thủ $A, B, C$ mỗi người bắn một viên đạn vào bia. Gọi:
* $A$: “xạ thủ $A$ bắn trúng”,
* $B$: “xạ thủ $B$ bắn trúng”,
* $C$: “xạ thủ $C$ bắn trúng”.

a) Hãy dịch sang lời các biến cố: $ABC$, $\overline{A}\overline{B}\overline{C}$, $A \cup B \cup C$.  
b) Xét các biến cố:
* $D =$ “Có ít nhất hai xạ thủ bắn trúng”
* $E =$ “Có nhiều nhất một xạ thủ bắn trúng”
* $F =$ “Chỉ có một xạ thủ bắn trúng”
* $G =$ “Chỉ có xạ thủ $C$ bắn trúng”.  
Hãy biểu diễn chúng qua $A, B, C$.

---

## 1.2. Ôn nhanh mấy quy tắc đếm (Vũ khí tính $|\Omega|$ và $|A|$)

### 1.2.1. Quy tắc nhân — Làm theo từng bước (liên tiếp)
Khi một việc phải trải qua $k$ bước nối tiếp nhau: bước 1 có $n_1$ cách, bước 2 có $n_2$ cách, ..., bước $k$ có $n_k$ cách → Tổng số cách làm xong việc là $n_1 \cdot n_2 \cdots n_k$.

> **Đời thường:** Bạn có 3 cái áo và 2 cái quần. Muốn mặc thành bộ đi học (bước 1 chọn áo, bước 2 chọn quần) → có $3 \times 2 = 6$ bộ đồ.

* **Ví dụ:** Có bao nhiêu cách rút lần lượt **có hoàn lại** (rút ra xem xong nhét lại vào bộ bài) 3 lá từ bộ bài 52 lá?

### 1.2.2. Quy tắc cộng — Chia thành các trường hợp riêng biệt
Khi một việc có thể hoàn thành theo $k$ phương án khác nhau (chọn phương án này thì thôi phương án kia): phương án 1 có $n_1$ cách, ..., phương án $k$ có $n_k$ cách → Tổng số cách là $n_1 + n_2 + \dots + n_k$.

> **Đời thường:** Đi từ nhà đến trường có thể đi bằng 2 tuyến xe buýt hoặc 3 đường đi xe máy → có $2 + 3 = 5$ cách đi.

* **Ví dụ:** Tung hai con xúc xắc đồng chất. Có bao nhiêu khả năng tổng số chấm nhỏ hơn 8?

### 1.2.3. Hoán vị — Đổi chỗ tất cả mọi người
* **Định nghĩa:** Là cách sắp xếp thứ tự của toàn bộ $n$ phần tử khác nhau.
* **Công thức xếp hàng ngang:**
  $$P_n = n!$$
  * *Ví dụ:* Có bao nhiêu cách xếp 10 người ngồi vào một dãy 10 ghế? (ĐS: $P_{10} = 10!$).
* **Công thức xếp quanh bàn tròn:** Vì bàn tròn xoay đi xoay lại vẫn giống nhau nên phải cố định 1 người làm mốc, số cách là $(n-1)!$.
  * *Ví dụ:* Có bao nhiêu cách xếp 10 người ngồi quanh một bàn tròn có 10 ghế?

### Chỉnh hợp và Tổ hợp — Hai anh em sinh đôi rất dễ nhầm!
Cả hai đều là lấy $k$ phần tử từ $n$ phần tử khác nhau, nhưng khác nhau đúng một câu hỏi: **"Thứ tự có quan trọng không?"**

* **Chỉnh hợp ($A_n^k$) — CÓ quan tâm thứ tự:** Lấy ra $k$ phần tử rồi còn xếp chỗ/phân vai cho chúng.
  $$A_n^k = \frac{n!}{(n-k)!}$$
  *(Ví dụ: Chọn 3 người từ 10 người làm Lớp trưởng, Lớp phó, Thủ quỹ → đổi vai là thành cách chọn khác → dùng $A_{10}^3$).*
* **Tổ hợp ($C_n^k$) — KHÔNG quan tâm thứ tự:** Chỉ cần bốc ra một nhóm $k$ phần tử, ai trước ai sau không quan trọng.
  $$C_n^k = \frac{n!}{k!(n-k)!}$$
  *(Ví dụ: Chọn 3 người từ 10 người đi bê bàn ghế → chọn An-Bình-Cường cũng như Cường-Bình-An → dùng $C_{10}^3$).*
  * *Ví dụ:* Có bao nhiêu cách rút ngẫu nhiên 3 lá bài từ một bộ bài?

**Mẹo nhớ nhanh:**
* Muốn dùng Hoán vị / Chỉnh hợp / Tổ hợp thì các phần tử phải **phân biệt** nhau.
* **Tổ hợp ($C$):** Bốc một nắm cùng lúc, không phân biệt trước sau.
* **Chỉnh hợp ($A$):** Bốc từng cái hoặc xếp vào vị trí có tên/số thứ tự.

* **Ví dụ:** Có bao nhiêu cách lấy ra 3 lá bài từ bộ bài 52 lá theo 3 kiểu:
  a) Lấy cùng một lúc.
  b) Lấy lần lượt không hoàn lại.
  c) Lấy lần lượt có hoàn lại.

### 1.2.4. Phân hoạch — Chia team
* Là việc chia $n$ phần tử vào $r$ nhóm (ngăn) với sĩ số cho trước: nhóm 1 có $n_1$ phần tử, nhóm 2 có $n_2$ phần tử, ..., nhóm $r$ có $n_r$ phần tử (trong mỗi nhóm không quan tâm thứ tự).
* **Công thức:**
  $$C_n^{n_1, n_2, \dots, n_r} = \frac{n!}{n_1! n_2! \dots n_r!} \quad (n_1 + n_2 + \dots + n_r = n)$$
* **Ví dụ:** Có bao nhiêu cách chia việc cho một đội CSGT gồm 10 người: 2 người trực cơ quan, 4 người đi tuần, 2 người đi họp và 2 người liên kết đội khác?

---

## 1.3. Định nghĩa cổ điển của xác suất

Nói nôm na, nếu mọi khả năng trong không gian mẫu đều "công bằng như nhau" (đồng khả năng), thì xác suất để biến cố $A$ xảy ra chỉ đơn giản là **tỷ lệ giữa số kết quả đẹp ý ta trên tổng số kết quả có thể xảy ra**:
$$P(A) = \frac{|A|}{|\Omega|}$$

**Lưu ý nhỏ:**
* Xác suất luôn nằm trong đoạn từ $0$ đến $1$: $0 \le P(A) \le 1$ (tính ra $>1$ hay số âm là biết chắc chắn tính nhầm rồi đấy!).
* $P(\emptyset) = 0$ (không đời nào xảy ra); $P(\Omega) = 1$ (chắc chắn $100\%$).

**Quy trình 4 bước giải bài toán xác suất cơ bản:**
1. Nhìn xem đề đang làm **phép thử** gì → tính tổng số khả năng $|\Omega|$.
2. Đọc kỹ câu hỏi, **đặt tên biến cố** $A$ cần tính.
3. Đếm xem có bao nhiêu trường hợp **thỏa mãn $A$** → tính $|A|$.
4. Lấy $|A|$ chia $|\Omega|$ là xong!

**Một số ví dụ thực hành:**
* **Ví dụ 4:** Tung một đồng xu đồng chất 2 lần. Xác suất để xuất hiện ít nhất một mặt ngửa là bao nhiêu?
* **Ví dụ 5:** Rút đồng thời 5 lá bài từ bộ bài 52 lá. Tìm xác suất rút được 2 cây Át và 3 cây J.
* **Ví dụ 6:** Trong túi có 10 quả bóng xanh và 5 quả bóng đỏ, lấy đồng thời 3 quả. Tính xác suất để:
  * Có đúng 2 quả bóng đỏ.
  * Ít nhất một quả bóng đỏ.
* **Ví dụ 7:** Trong túi có 6 bóng xanh, 5 bóng đỏ, 4 bóng vàng. Lấy lần lượt **có hoàn lại** 3 quả. Tính xác suất để:
  * Có đúng 2 quả bóng đỏ.
  * Có đúng 2 màu trong 3 quả lấy ra.
  * Có ít nhất một quả bóng xanh.
* **Ví dụ 7.1:** Làm lại Ví dụ 7, nhưng lần này lấy lần lượt **không hoàn lại** 3 quả bóng.

### Kiểm tra nhanh 5 phút & Bài tập về nhà
* **Kiểm tra 5 phút:** Một hộp có 3 bóng xanh, 5 bóng đỏ. Lấy lần lượt không hoàn lại 3 quả. Tìm xác suất lấy được 2 đỏ 1 xanh.
* **Bài tập về nhà:**
  * Không bắt buộc: $4, 8, 16, 17 \text{ (tr. 27-30)}$
  * Bắt buộc: $10, 11, 16, 18, 27 \text{ (tr. 37-39)}; 9, 10, 11, 12 \text{ (tr. 46)}$

---

# Bài 2: CÁC QUY TẮC XÁC SUẤT

Không phải lúc nào ta cũng ngồi đếm $|A|$ với $|\Omega|$ được. Khi bài toán có nhiều sự kiện đan xen nhau, ta dùng các quy tắc cộng, nhân và xác suất có điều kiện để "lắp ghép" kết quả.

## 2.1. Quy tắc xác suất cộng

**Định lí cộng xác suất:**  
Với hai biến cố $A$ và $B$ bất kỳ:
$$P(A \cup B) = P(A) + P(B) - P(AB)$$

> **Tại sao phải trừ đi $P(AB)$?** Hãy tưởng tượng lớp bạn có 30 bạn thích trà sữa ($A$) và 25 bạn thích cà phê ($B$), trong đó có 10 bạn thích **cả hai** ($AB$). Nếu lấy $30 + 25 = 55$ thì 10 bạn thích cả hai bị đếm **2 lần**! Nên phải trừ bớt 1 lần phần giao $AB$ đi.

* **Ví dụ 1:** Xác suất một sinh viên thi qua môn Toán 4 là $\frac{2}{3}$, qua Toán 5 là $\frac{4}{9}$ và qua cả 2 môn là $\frac{1}{4}$.
  a) Tính xác suất sinh viên đó qua ít nhất một môn.
  b) Tính xác suất sinh viên đó chỉ qua đúng một môn.

**Các hệ quả cực kỳ hữu ích:**
* **Hệ quả 1 (Xung khắc):** Nếu $A$ và $B$ không thể cùng xảy ra ($AB = \emptyset$) thì chẳng có gì bị đếm trùng cả:
  $$P(A \cup B) = P(A) + P(B)$$
* **Hệ quả 2 (Mở rộng cho $n$ biến cố đôi một xung khắc):**
  $$P(A_1 \cup A_2 \cup \dots \cup A_n) = P(A_1) + P(A_2) + \dots + P(A_n)$$
* **Hệ quả 3 (Biến cố đối — chiêu "đánh vòng" kinh điển):**
  $$P(A) = 1 - P(\overline{A})$$
  *(Khi đề hỏi "ít nhất 1 cái...", tính thẳng thường rất nhiều trường hợp. Hãy tính ngược lại "không có cái nào" rồi lấy $1$ trừ đi cho nhanh!)*
* **Hệ quả 4 (Chỉ có $A$, không có $B$):**
  $$P(A\overline{B}) = P(A) - P(AB)$$

**Định lí 2 (Mở rộng cho 3 biến cố):**  
Với $A, B, C$ bất kỳ:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC)$$

* **Ví dụ 2:** Một lớp có 100 sinh viên: 54 bạn học Toán, 69 bạn học Lịch sử và 35 bạn học cả hai. Chọn ngẫu nhiên 1 bạn. Tìm xác suất để:
  (a) Bạn đó học cả Toán và Lịch sử;
  (b) Bạn đó không học môn nào cả;
  (c) Bạn đó học Lịch sử nhưng không học Toán.

---

## 2.2. Xác suất có điều kiện — Khi ta biết trước một "manh mối"

Trong thực tế, khi có thêm thông tin (manh mối), nhận định của ta về xác suất sẽ thay đổi ngay.
* Ví dụ: Bình thường xác suất trời mưa hôm nay là $30\%$. Nhưng nếu bạn nhìn ra cửa sổ thấy **mây đen kéo kín trời** (manh mối $A$ đã xảy ra), xác suất trời mưa lúc này vọt lên $85\%$!

* **Ví dụ 1:** Gieo 1 con xúc xắc. Gọi $A$: "ra mặt lẻ" $\{1, 3, 5\}$, $B$: "ra mặt 3 chấm". Nếu có người mách nhỏ bạn là **"ra mặt lẻ rồi đấy"** (tức $A$ đã xảy ra), thì xác suất ra mặt 3 chấm không còn là $1/6$ nữa mà tăng lên thành $1/3$!

**Định nghĩa:**  
Xác suất để biến cố $B$ xảy ra **với điều kiện đã biết $A$ xảy ra** ký hiệu là $P(B|A)$ (đọc là "xác suất của $B$ khi biết $A$").

**Công thức:**
$$P(B|A) = \frac{P(AB)}{P(A)}, \quad P(A) > 0$$
*(Hiểu đơn giản: Khi $A$ đã xảy ra, $A$ trở thành "không gian mẫu mới" thu hẹp lại).*

* **Ví dụ 2:** Xác suất một chuyến bay cất cánh đúng giờ là $0,9$; hạ cánh đúng giờ là $0,85$; vừa cất cánh vừa hạ cánh đúng giờ là $0,8$. Tính xác suất để chuyến bay:
  a) hạ cánh đúng giờ biết rằng nó đã cất cánh đúng giờ;
  b) cất cánh không đúng giờ biết rằng nó đã hạ cánh đúng giờ;
  c) hạ cánh không đúng giờ biết rằng nó cất cánh cũng không đúng giờ.

---

## 2.3. Quy tắc xác suất nhân

Từ công thức xác suất có điều kiện, nhân chéo lên ta có ngay quy tắc nhân để tính xác suất **hai chuyện cùng xảy ra**:
$$P(AB) = P(A)P(B|A) = P(B)P(A|B)$$

* **Ví dụ 1:** Một hộp có 20 sản phẩm, trong đó 5 cái bị lỗi. Lấy ngẫu nhiên lần lượt 2 cái (không bỏ lại). Xác suất để cả hai cái đều lỗi là bao nhiêu? *(Cái đầu lỗi thì hộp chỉ còn 19 cái với 4 cái lỗi thôi nhé!)*

### Biến cố độc lập
Nếu $A$ xảy ra hay không cũng mặc kệ $B$ ($P(B|A) = P(B)$), ta nói $A$ và $B$ **độc lập**, và công thức nhân trở nên siêu gọn:
$$P(AB) = P(A)P(B)$$
* **Chú ý:** Nếu $A$ và $B$ độc lập thì các cặp $(A, \overline{B})$, $(\overline{A}, B)$, $(\overline{A}, \overline{B})$ cũng độc lập luôn.

* **Ví dụ 2:** Có hai túi bóng: Túi 1 gồm 3 trắng, 7 xanh; Túi 2 gồm 10 trắng, 15 xanh. Từ mỗi túi lấy ngẫu nhiên 1 quả. Tính xác suất để hai quả lấy ra cùng màu.

### Quy tắc nhân tổng quát
Với $n$ biến cố $A_1, A_2, \dots, A_n$ bất kỳ:
$$P(A_1 A_2 \dots A_n) = P(A_1) P(A_2|A_1) \dots P(A_n|A_1 A_2 \dots A_{n-1})$$
Nếu cả $n$ biến cố độc lập nhau:
$$P(A_1 A_2 \dots A_n) = P(A_1) P(A_2) \dots P(A_n)$$

* **Ví dụ 3:** Một chùm có 6 chiếc chìa khóa, chỉ có 1 chiếc mở được cửa. Thử lần lượt từng chiếc (chiếc nào không mở được thì bỏ ra). Tính xác suất để mở được cửa ở đúng lần thử thứ 3.
* **Ví dụ 4:** Ba xạ thủ mỗi người bắn 1 viên đạn vào bia, xác suất trúng lần lượt là $0,7; 0,6; 0,8$. Tính xác suất để:
  a) Có đúng một người bắn trúng.
  b) Có ít nhất hai người bắn trúng.

---

## 2.4. Công thức xác suất đầy đủ và Quy tắc Bayes

Đây là hai công thức **cực kỳ quan trọng** cả khi đi thi lẫn trong ngành CNTT (lọc email spam, chẩn đoán y khoa, thuật toán Naive Bayes trong Machine Learning).

### Hệ biến cố đầy đủ là gì?
Hãy tưởng tượng bạn chia toàn bộ không gian mẫu $\Omega$ thành $n$ mảnh ghép $B_1, B_2, \dots, B_n$ như cắt một chiếc bánh pizza:
* Các miếng không chồng lên nhau (đôi một xung khắc): $B_i \cap B_j = \emptyset \quad (\forall i \ne j)$.
* Ghép hết các miếng lại thì vừa khít chiếc bánh: $B_1 \cup B_2 \cup \dots \cup B_n = \Omega$.

Khi đó $\{B_1, B_2, \dots, B_n\}$ được gọi là một **hệ biến cố đầy đủ** (có thể hiểu nôm na là "tất cả các nguyên nhân/nguồn gốc có thể xảy ra").

### Định lí 1: Công thức xác suất đầy đủ (Đi xuôi: Từ nguyên nhân → Kết quả)
Nếu $\{B_1, B_2, \dots, B_n\}$ là hệ biến cố đầy đủ ($P(B_i) \ne 0$), thì với biến cố $A$ bất kỳ:
$$P(A) = \sum_{i=1}^{n} P(B_i A) = \sum_{i=1}^{n} P(B_i) P(A|B_i)$$

> **Hiểu nôm na:** Muốn biết tỷ lệ sản phẩm lỗi chung của cả nhà máy ($P(A)$), ta cứ lấy tỷ lệ sản lượng của từng dây chuyền nhân với tỷ lệ lỗi của dây chuyền đó, rồi cộng hết lại!

* **Ví dụ 1:** Trong một nhà máy, 3 máy $B_1, B_2, B_3$ lần lượt sản xuất $30\%, 45\%, 25\%$ tổng sản lượng. Tỷ lệ phế phẩm của 3 máy tương ứng là $2\%, 3\%, 2\%$. Chọn ngẫu nhiên 1 sản phẩm. Tính xác suất để nó là phế phẩm.

### Định lí 2: Quy tắc Bayes (Đi ngược: Thấy hậu quả → Truy tìm thủ phạm!)
Nếu đã thấy kết quả $A$ xảy ra rồi, xác suất để nó xuất phát từ "thủ phạm" $B_i$ là:
$$P(B_i|A) = \frac{P(A|B_i)P(B_i)}{P(A)} = \frac{P(B_i)P(A|B_i)}{\sum_{j=1}^{n} P(B_j)P(A|B_j)}$$

> **Liên hệ thực tế (CNTT):** Khi Gmail nhận được một email có chữ *"Trúng thưởng 1 tỷ"* (hậu quả $A$), bộ lọc Spam sẽ dùng **Bayes** để tính ngược lại: *"Khả năng email này là thư rác ($B_1$) hay thư thật ($B_2$)?"*

* **Ví dụ 2:** Quay lại Ví dụ 1, lấy ngẫu nhiên 1 sản phẩm và thấy nó là phế phẩm. Tính xác suất để cái phế phẩm đó là do máy $B_3$ "gây ra".
* **Ví dụ bổ sung:** Một đội có 3 nhóm xạ thủ: Nhóm 1 (30 người, xác suất trúng $0,8$), Nhóm 2 (25 người, xác suất trúng $0,9$), Nhóm 3 (15 người, xác suất trúng $0,95$). Chọn ngẫu nhiên 1 người cho bắn 1 phát thì thấy **bắn trượt**. Tìm xác suất để người đó thuộc nhóm 3.
* **Ví dụ 3:** Cảnh sát đặt ra đa bắn tốc độ ở 4 vị trí $A, B, C, D$ với thời gian hoạt động lần lượt là $40\%, 30\%, 20\%, 30\%$. Một tài xế phóng quá tốc độ phải đi qua một trong 4 vị trí này với xác suất tương ứng $0,2; 0,1; 0,5; 0,2$. Tìm xác suất anh ta bị ăn biên bản phạt?

### Bài tập về nhà
* $5, 6, 15 \text{ (tr. 45-46)}$
* $3, 5, 10, 13, 20 \text{ (tr. 53-56)}$
* $2, 7, 8 \text{ (tr. 60-61)}$
* $1, 7, 8, 9, 10, 11, 12 \text{ (tr. 62-63)}$

---

# Bài 3: BIẾN NGẪU NHIÊN MỘT CHIỀU

## 3.1. Biến ngẫu nhiên (BNN) là cái gì?

Ở Bài 1 và 2, kết quả của phép thử có thể là chữ (Sấp/Ngửa, Đạt/Trượt, Bóng Xanh/Đỏ...). Nhưng máy tính và toán học lại thích làm việc với **con số**. Thế nên ta gắn cho mỗi kết quả ngẫu nhiên một con số — đó chính là **Biến ngẫu nhiên**!

* **Định nghĩa:** Biến ngẫu nhiên là một hàm số gán mỗi phần tử trong không gian mẫu $\Omega$ với một số thực.
* **Ví dụ 1:** Tung 1 con xúc xắc, gọi $X$ là số chấm xuất hiện → $X$ là biến ngẫu nhiên nhận các giá trị trong tập $\{1, 2, 3, 4, 5, 6\}$.
* **Ký hiệu:** Tên biến viết hoa ($X, Y, Z, \dots$), giá trị cụ thể viết thường ($x, y, z, \dots$).
* $(X = x)$: Biến cố "$X$ nhận đúng giá trị $x$"; $(a \le X \le b)$: Biến cố "$X$ rơi vào đoạn từ $a$ đến $b$".

**Có 2 họ biến ngẫu nhiên lớn:**
1. **Biến ngẫu nhiên rời rạc (Đếm được):** Giá trị nhảy từng bậc, đếm từng cái một (số tin nhắn nhận được trong 1 giờ, số lỗi bug trong code, số lần tung đồng xu ra mặt ngửa...).
2. **Biến ngẫu nhiên liên tục (Đo được):** Giá trị lấp đầy cả một khoảng $(a; b)$ — bạn có thể chia nhỏ mãi không hết (thời gian tải một trang web, chiều cao sinh viên, lượng mưa, tuổi thọ pin điện thoại...).

---

## 3.2. Phân phối xác suất của Biến ngẫu nhiên

Nếu biến ngẫu nhiên là "những con số có thể xảy ra", thì **phân phối xác suất** là bản mô tả xem mỗi con số (hoặc mỗi khoảng số) có khả năng xảy ra lớn cỡ nào.

### 3.2.1. Biến ngẫu nhiên rời rạc

**Hàm xác suất $f(x)$:** Phải thỏa mãn 3 điều kiện rất tự nhiên:
1. $f(x) \ge 0$ với mọi $x$ (xác suất không thể âm).
2. $\sum_{x \in X} f(x) = 1$ (cộng hết mọi khả năng lại phải tròn $100\%$).
3. $P(X = x) = f(x)$.

**Chú ý:**
* Muốn tính xác suất $X$ rơi vào đoạn $[a, b]$, cứ cộng hết xác suất các điểm nằm trong đó lại:
  $$P(a \le X \le b) = \sum_{a \le x \le b} P(X = x) = \sum_{a \le x \le b} f(x)$$
* Thường được trình bày gọn gàng thành **bảng phân bố xác suất**:

| $X$ | $x_1$ | $x_2$ | $\dots$ | $x_n$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $f(x_1)$ | $f(x_2)$ | $\dots$ | $f(x_n)$ |

* **Ví dụ 1:** Một lô hàng có 8 chiếc máy tính giống hệt nhau, trong đó 3 chiếc bị lỗi. Một trường học mua ngẫu nhiên 3 chiếc.
  a) Lập bảng phân phối xác suất cho số máy bị lỗi.
  b) Tính xác suất để trường mua phải ít nhất 1 chiếc bị lỗi.

**Hàm phân phối tích lũy $F(x)$ — Cộng dồn từ đầu đến điểm $x$:**
$$F(x) = P(X \le x) = \sum_{t \le x} f(t), \quad -\infty < x < \infty$$

> **Hiểu nôm na:** $f(x)$ giống như "tiền bạn tiêu đúng ngày thứ $x$", còn $F(x)$ là "tổng số tiền bạn đã tiêu **cộng dồn** từ đầu tháng đến hết ngày thứ $x$".

**Chú ý (với BNN rời rạc):**
* $P(X < a) = F(a - 0)$ (giới hạn trái của $F(x)$ tại $a$, hiểu là cộng dồn tới ngay trước $a$, không tính $a$).
* $f(a) = P(X = a) = F(a) - F(a - 0)$ (bước nhảy tại điểm $a$).

* **Ví dụ 2:** Tìm hàm phân phối tích lũy $F(x)$ của $X$ ở Ví dụ 1.
* **Ví dụ 3:** Từ $F(x)$ ở Ví dụ 2, tính:
  a) $P(X \le 2)$; \quad b) $P(X = 2)$; \quad c) $P(1 \le X < 3)$.

---

### 3.2.2. Biến ngẫu nhiên liên tục

Với biến liên tục (ví dụ: thời gian chờ xe buýt từ $0$ đến $10$ phút), xác suất để xe đến vào **đúng chuẩn** $5.0000000\dots$ phút gần như bằng $0$! Vì vậy, ta không tính xác suất tại 1 điểm lẻ mà tính trên **một khoảng** bằng diện tích dưới đường cong (tích phân).

**Hàm mật độ xác suất $f(x)$:** Thỏa mãn 3 điều kiện:
1. $f(x) \ge 0, \quad \forall x \in \mathbb{R}$.
2. $\int_{-\infty}^{+\infty} f(x) \, dx = 1$ (tổng diện tích dưới toàn bộ đường cong bằng $1$).
3. $P(a < X < b) = \int_{a}^{b} f(x) \, dx$.

**Điểm sướng nhất của BNN liên tục:** Vì $P(X = x) = 0$ tại từng điểm lẻ, nên có dấu "$=$" ở hai đầu mút hay không đều **như nhau hết**:
$$P(a \le X \le b) = P(a \le X < b) = P(a < X \le b) = P(a < X < b) = \int_{a}^{b} f(x) \, dx$$

* **Ví dụ 1:** Cho biến ngẫu nhiên $X$ có hàm mật độ:
  $$f(x) = \begin{cases} k(2-x)^2, & 0 < x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  a) Tìm $k$. *(Mẹo: dùng điều kiện tích phân toàn miền bằng 1)* \quad b) Tính $P(1 < X < 2)$.
* **Ví dụ 2:** Thời gian (đơn vị: 100 giờ) một gia đình chạy máy hút bụi trong một năm là BNN liên tục $X$ có hàm mật độ:
  $$f(x) = \begin{cases} x, & 0 < x < 1 \\ 2 - x, & 1 \le x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  Tìm xác suất để thời gian chạy máy hút bụi trong một năm:
  a) ít hơn 120 giờ. \quad b) từ 50 đến 100 giờ. *(Chú ý đổi đơn vị sang "100 giờ" trước khi thay cận nhé!)*

**Hàm phân phối tích lũy $F(x)$ của BNN liên tục:**
$$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t) \, dt, \quad -\infty < x < \infty$$

**Chú ý quan hệ ngược lại siêu tiện:**
* Đạo hàm của $F(x)$ ra ngay hàm mật độ: $f(x) = F'(x)$.
* Tính xác suất trên đoạn $[a, b]$ chỉ cần trừ hai đầu mút:
  $$P(a < X < b) = P(a \le X \le b) = P(a \le X < b) = P(a < X \le b) = F(b) - F(a)$$

* **Ví dụ 3:** Cho $X$ có hàm mật độ:
  $$f(x) = \begin{cases} \frac{x^2}{3}, & -1 < x < 2 \\ 0, & x \notin (-1; 2) \end{cases}$$
  Tìm hàm phân phối tích lũy $F(x)$ của $X$.
* **Ví dụ 4:** Cho $X$ có hàm tích lũy:
  $$F(x) = \begin{cases} 0, & x \le 0 \\ 1 - e^{-8x}, & x > 0 \end{cases}$$
  a) Tìm hàm mật độ $f(x)$. \quad b) Tính $P\left(X < \frac{1}{2}\right)$.

### Bài tập về nhà
$2, 7, 8 \text{ (tr. 60-61)}; 1, 7 \text{ (tr. 62)}; 5, 7, 8, 9, 11, 12, 13, 14, 20, 21, 22, 25, 26 \text{ (tr. 75-78)}; 2, 9 \text{ (tr. 99-100)}$.

---

# Bài 4: BIẾN NGẪU NHIÊN HAI CHIỀU

## 4.1. Biến ngẫu nhiên hai chiều — Khi hai thứ đi cặp với nhau

Đời thực hiếm khi chỉ có một yếu tố đứng một mình: chiều cao ($X$) hay đi kèm cân nặng ($Y$), số giờ ôn thi ($X$) đi kèm điểm thi ($Y$), lượng RAM ($X$) đi kèm tốc độ chạy app ($Y$).

* Khi ghép 2 biến ngẫu nhiên $X$ và $Y$ lại, ta được cặp $(X, Y)$ gọi là **biến ngẫu nhiên hai chiều**.
* $(X = x, Y = y)$ nghĩa là **cùng một lúc** $X$ nhận giá trị $x$ và $Y$ nhận giá trị $y$.
* Cả hai rời rạc → BNN 2 chiều rời rạc; cả hai liên tục → BNN 2 chiều liên tục.

---

## 4.2. Phân phối xác suất đồng thời

### 4.2.1. Biến ngẫu nhiên 2 chiều rời rạc

#### a) Định nghĩa
Hàm xác suất đồng thời $f(x, y)$ thỏa mãn:
1. $f(x, y) \ge 0, \quad \forall (x, y) \in (X, Y)$
2. $\sum_{x} \sum_{y} f(x, y) = 1$ (tổng tất cả các ô trong bảng phải bằng $1$)
3. $P(X = x, Y = y) = f(x, y)$

Với miền $A$ bất kỳ trong mặt phẳng $Oxy$:
$$P((X, Y) \in A) = \sum_{(x, y) \in A} f(x, y)$$
Hàm $f(x, y)$ thường được viết thành **bảng phân bố xác suất đồng thời** (hàng là $X$, cột là $Y$, mỗi ô bên trong là xác suất cả hai cùng xảy ra).

* **Ví dụ 1:** Chọn ngẫu nhiên 2 chiếc ruột bút bi từ hộp có 3 ruột xanh lơ, 2 ruột đỏ, 3 ruột xanh lá. Gọi $X$ là số ruột xanh lơ, $Y$ là số ruột đỏ lấy được. Tìm:
  a) Phân phối xác suất đồng thời $f(x, y)$.
  b) $P(X + Y \le 1)$.

#### b) Phân phối biên duyên — "Cộng ngang cộng dọc ra rìa bảng"
Từ bảng chung của cả $X$ và $Y$, nếu bạn chỉ muốn quan tâm riêng đến $X$ (mặc kệ $Y$) hoặc riêng $Y$ (mặc kệ $X$), chỉ việc cộng dồn theo hàng hoặc theo cột ra **ngoài biên** của bảng (nên mới gọi là *biên duyên*):
* **Biên duyên của $X$:** $g(x) = \sum_{y} f(x, y)$
* **Biên duyên của $Y$:** $h(y) = \sum_{x} f(x, y)$
* **Ví dụ 2:** Tìm hàm phân phối biên duyên của $X$ và $Y$ trong Ví dụ 1.

#### c) Phân phối có điều kiện
Giống hệt Bài 2: biết trước một biến bằng bao nhiêu, ta lấy xác suất đồng thời chia cho biên duyên của biến đã biết:
* Phân phối của $Y$ khi biết $X = x$:
  $$f(y|x) = \frac{f(x, y)}{g(x)}, \quad g(x) > 0$$
* Phân phối của $X$ khi biết $Y = y$:
  $$f(x|y) = \frac{f(x, y)}{h(y)}, \quad h(y) > 0$$
* **Ví dụ 3:** Tiếp Ví dụ 2, tìm phân phối có điều kiện của $X$ biết $Y = 1$, từ đó tính $P(X = 0 | Y = 1)$.

#### d) Độc lập thống kê
$X$ và $Y$ gọi là **độc lập thống kê** $\Leftrightarrow$ mọi ô trong bảng đều bằng tích hai ô biên duyên tương ứng:
$$f(x, y) = g(x)h(y), \quad \forall (x, y) \in (X, Y)$$
*(Chỉ cần tìm thấy đúng 1 ô bị lệch là kết luận ngay: KHÔNG độc lập!)*

* **Ví dụ 4:** Cho $X$ và $Y$ là hai BNN độc lập có bảng phân phối:

| $X$ | $2$ | $3$ | $5$ | $6$ |
| :--- | :---: | :---: | :---: | :---: |
| $P(X=x)$ | $0.2$ | $0.3$ | $0.1$ | $0.4$ |

| $Y$ | $-1$ | $2$ |
| :--- | :---: | :---: |
| $P(Y=y)$ | $0.6$ | $0.4$ |

Hãy lập bảng phân phối đồng thời của $(X, Y)$ và kiểm tra lại tính độc lập.

---

### 4.2.2. Biến ngẫu nhiên 2 chiều liên tục

Tư duy y hệt rời rạc, chỉ đổi dấu **tổng ($\sum$)** thành **tích phân ($\int$)**!

#### a) Định nghĩa
Hàm $f(x, y)$ là hàm mật độ đồng thời của $(X, Y)$ nếu:
1. $f(x, y) \ge 0, \quad \forall (x, y) \in (X, Y)$
2. $\int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} f(x, y) \, dx \, dy = 1$
3. $P((X, Y) \in A) = \iint_{A} f(x, y) \, dx \, dy$ với $A$ là miền trong mặt phẳng $Oxy$.

* **Ví dụ 1:** Cho $(X, Y)$ có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} k(2x + 3y), & 0 < x < 1; \, 0 < y < 1 \\ 0, & (x, y) \notin (0,1) \times (0,1) \end{cases}$$
  a) Tìm $k$?
  b) Tìm $P((X, Y) \in A)$, với $A = \left\{(x, y) \mid 0 < x < \frac{1}{2}, \, \frac{1}{4} < y < \frac{1}{2}\right\}$.

#### b) Phân phối biên duyên
* **Hàm mật độ biên duyên của $X$** (tích phân triệt tiêu biến $y$): $g(x) = \int_{-\infty}^{+\infty} f(x, y) \, dy$
* **Hàm mật độ biên duyên của $Y$** (tích phân triệt tiêu biến $x$): $h(y) = \int_{-\infty}^{+\infty} f(x, y) \, dx$
* *Nhận xét:* $g(x)$ và $h(y)$ chính là hàm mật độ riêng của $X$ và $Y$.
* **Ví dụ 2:** Tìm các hàm mật độ biên duyên $g(x)$ và $h(y)$ từ Ví dụ 1.

#### c) Phân phối có điều kiện
* $f(y|x) = \frac{f(x, y)}{g(x)}, \quad g(x) > 0$
* $f(x|y) = \frac{f(x, y)}{h(y)}, \quad h(y) > 0$
* **Ví dụ 3:** Cho $(X, Y)$ có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} 10xy^2, & 0 < x < y < 1 \\ 0, & (x, y) \notin (0,1) \times (0,1) \end{cases}$$
  a) Tìm hàm mật độ biên duyên $g(x)$, $h(y)$ và hàm mật độ có điều kiện $f(y|x)$.
  b) Tính $P\left(Y > \frac{1}{2} \mid X = 0,25\right)$.

#### d) Độc lập thống kê
$X$ và $Y$ độc lập thống kê $\Leftrightarrow f(x, y) = g(x)h(y)$ với $\forall (x, y) \in (X, Y)$.

* **Ví dụ 4:** Xét xem $X$ và $Y$ trong Ví dụ 1 có độc lập không?
* **Ví dụ 5:** Cho $(X, Y)$ có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} k \cdot x^2(1+y), & 0 < x < 1, \, 0 < y < 2 \\ 0, & (x, y) \notin (0,1) \times (0,2) \end{cases}$$
  a) Tìm $k$.
  b) Tìm các phân phối biên duyên. $X$ và $Y$ có độc lập không?
  c) Tính $P(X > 1/2)$.

### Bài tập về nhà
$3, 4, 5, 7, 11, 13, 19, 22 \text{ (tr. 94-98)}$.

---

# Bài 5: ĐẶC TRƯNG CỦA BIẾN NGẪU NHIÊN MỘT CHIỀU

Nhìn cả một bảng số hay một hàm mật độ dài ngoằng nhiều khi rất rối mắt. Trong đời thường, để tóm tắt nhanh một tập dữ liệu, người ta thường hỏi 2 câu:
1. **"Trung bình nó khoảng bao nhiêu?"** → Đó là **Kỳ vọng** ($E(X)$).
2. **"Nó có ổn định không hay lúc cao vút lúc tụt đáy?"** → Đó là **Phương sai** ($D(X)$) và **Độ lệch chuẩn** ($\sigma$).

## 5.1. Kỳ vọng — Giá trị trung bình "mong đợi" về lâu dài

### 5.1.1. Kỳ vọng của biến ngẫu nhiên $X$
**Định nghĩa:** Kỳ vọng của $X$ (ký hiệu $E(X)$ hoặc $\mu$) là giá trị trung bình có trọng số theo xác suất.

> **Hiểu nôm na:** Bạn chơi một trò quay thưởng: $90\%$ cơ hội trúng $0$ đồng, $10\%$ cơ hội trúng $100.000$ đồng. Nếu chơi 1 lần thì chỉ có thể nhận $0$ hoặc $100.000$. Nhưng nếu chơi lặp đi lặp lại cả nghìn lần, trung bình mỗi lượt bạn thu về $0 \times 0,9 + 100.000 \times 0,1 = 10.000$ đồng. Con số đó chính là **kỳ vọng**!

**Cách tính:**
* Nếu $X$ rời rạc:
  $$\mu = E(X) = \sum_{x \in X} x f(x) = x_1 f(x_1) + x_2 f(x_2) + \dots + x_n f(x_n) + \dots$$
* Nếu $X$ liên tục:
  $$\mu = E(X) = \int_{-\infty}^{+\infty} x f(x) \, dx$$

**Ví dụ:**
* **Ví dụ 1:** Tìm kỳ vọng của BNN rời rạc $X$ có bảng phân phối:

| $X$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $\frac{1}{35}$ | $\frac{12}{35}$ | $\frac{18}{35}$ | $\frac{4}{35}$ |

* **Ví dụ 2:** Tuổi thọ (giờ) của một thiết bị điện tử là BNN $X$ có hàm mật độ:
  $$f(x) = \begin{cases} \frac{20000}{x^3}, & x > 100 \\ 0, & x \le 100 \end{cases}$$
  Hãy tính tuổi thọ trung bình của thiết bị này.
* **Ví dụ 3:** Thời gian (đơn vị: 100 giờ) một gia đình chạy máy hút bụi trong một năm là BNN liên tục $X$ có hàm mật độ:
  $$f(x) = \begin{cases} x, & 0 < x < 1 \\ 2 - x, & 1 \le x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  Hỏi trung bình một năm gia đình đó chạy máy hút bụi bao nhiêu giờ?
* **Ví dụ 4 (Bài học cảnh tỉnh!):** Một người nghiện chơi đề, ngày nào cũng đánh duy nhất con 86 với số tiền $10.000$ đồng. Hỏi trung bình mỗi ngày anh ta "kỳ vọng" lãi hay lỗ bao nhiêu? *(Tính xong là hiểu vì sao chủ đề luôn giàu còn người chơi luôn lỗ!)*
* **Ví dụ 5:** Một hộp có 3 bóng xanh và 5 bóng đỏ. Lấy lần lượt không hoàn lại 3 quả. Lập phân phối xác suất cho số bóng xanh lấy được và tính xem trung bình lấy được bao nhiêu quả xanh?

### 5.1.2. Kỳ vọng của hàm của biến ngẫu nhiên
Khi ta quan tâm đến một đại lượng mới $g(X)$ (chẳng hạn $X$ là số sản phẩm bán được, còn $g(X) = 50X - 200$ là tiền lãi), không cần lập lại bảng phân phối cho $g(X)$ làm gì cho mệt, cứ thay thẳng $x$ bằng $g(x)$ vào công thức:
* Rời rạc: $\mu_{g(X)} = E[g(X)] = \sum g(x) f(x)$
* Liên tục: $\mu_{g(X)} = E[g(X)] = \int_{-\infty}^{+\infty} g(x) f(x) \, dx$

**Tính chất "rất ngoan" của kỳ vọng:**
* $E[g(X) \pm h(X)] = E[g(X)] \pm E[h(X)]$
* Với $a, b$ là hằng số: $E(aX + b) = aE(X) + b$. *(Nhân lương lên $a$ lần, thưởng thêm $b$ đồng thì thu nhập trung bình cũng nhân $a$ cộng $b$!)*

* **Ví dụ 1:** Cho $X$ có bảng phân phối:

| $X$ | $-1$ | $2$ | $3$ | $5$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $0.2$ | $0.3$ | $0.4$ | $0.1$ |

Tìm kỳ vọng của $Y = 3X^2 + 1$.
* **Ví dụ 2:** Cho $X$ có hàm mật độ:
  $$f(x) = \begin{cases} k \cdot x^2, & x \in (-1; 2) \\ 0, & x \notin (-1; 2) \end{cases}$$
  Tìm kỳ vọng của $g(X) = 4X + 3$.

---

## 5.2. Phương sai — Đo độ "bấp bênh" của dữ liệu

### 5.2.1. Phương sai của biến ngẫu nhiên $X$
Hãy tưởng tượng 2 quán trà sữa cùng có thời gian giao hàng trung bình là $20$ phút:
* Quán A giao lúc nào cũng loanh quanh $19–21$ phút → **Phương sai nhỏ** (rất ổn định, đáng tin).
* Quán B có hôm giao $5$ phút, có hôm bắt chờ $35$ phút → **Phương sai lớn** (bấp bênh, rủi ro cao).

**Định nghĩa:** Phương sai của $X$ (ký hiệu $D(X)$ hoặc $\sigma_X^2$) đo mức độ phân tán trung bình của $X$ quanh kỳ vọng $\mu$:
* Rời rạc: $D(X) = E[(X - \mu)^2] = \sum_{x} (x - \mu)^2 f(x)$
* Liên tục: $D(X) = E[(X - \mu)^2] = \int_{-\infty}^{+\infty} (x - \mu)^2 f(x) \, dx$

**Công thức tính nhanh (dùng 99% thời gian khi làm bài):**
$$D(X) = \sigma_X^2 = E(X^2) - [E(X)]^2$$
*(Câu thần chú dễ nhớ: **"Trung bình của bình phương trừ đi bình phương của trung bình"**).*

**Độ lệch chuẩn:** $\sigma = \sqrt{\sigma^2} = \sqrt{D(X)}$.
*(Vì phương sai bị bình phương đơn vị lên — ví dụ $\text{giờ}^2$ hay $\text{đồng}^2$ rất khó hình dung — nên ta khai căn ra **độ lệch chuẩn** để nó quay về đúng đơn vị gốc).*

* **Ví dụ 1:** Cho BNN $X$ có bảng xác suất:

| $X$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $0.2$ | $0.4$ | $0.3$ | $0.1$ |

Tính phương sai của $X$.
* **Ví dụ 2:** Nhu cầu hàng tuần đối với Pepsi (đơn vị: $1000$ lít) tại một chuỗi cửa hàng là BNN liên tục $X$ có hàm mật độ:
  $$f(x) = \begin{cases} 2(x - 1), & x \in (1; 2) \\ 0, & x \notin (1; 2) \end{cases}$$
  Tìm phương sai và độ lệch chuẩn của $X$.

### 5.2.2. Phương sai của hàm của biến ngẫu nhiên
$$D[g(X)] = \sigma_{g(X)}^2 = E[g(X)^2] - E^2[g(X)]$$

**Tính chất cực kỳ quan trọng (hay bị bẫy khi đi thi!):**
$$D(aX + b) = a^2 D(X) \quad \text{với mọi hằng số } a, b$$

> **Tại sao hằng số $b$ biến mất còn $a$ lại bị bình phương?** Nếu cả lớp đều được thầy cộng thêm $1$ điểm ($+b$), thì mức độ chênh lệch điểm giữa đứa giỏi nhất với đứa kém nhất vẫn y nguyên không đổi — độ phân tán không hề thay đổi! Còn nhân với $a$ thì khoảng cách giãn ra $a$ lần, mà phương sai lại tính theo bình phương nên phải nhân $a^2$.

* **Ví dụ 1:** Cho $X$ có hàm mật độ:
  $$f(x) = \begin{cases} \frac{x^2}{3}, & x \in (-1; 2) \\ 0, & x \notin (-1; 2) \end{cases}$$
  Tính phương sai của $g(X) = 4X + 3$.
* **Ví dụ 2:** Cho $X$ có hàm phân phối tích lũy:
  $$F(x) = \begin{cases} 0, & x \le 0 \\ 1 - e^{-2x}, & x > 0 \end{cases}$$
  Tính kỳ vọng và phương sai của $g(X) = e^{\frac{2X}{3}}$.

---

# Bài 6: ĐẶC TRƯNG CỦA BIẾN NGẪU NHIÊN HAI CHIỀU

Khi có 2 biến $X$ và $Y$ đi cùng nhau, câu hỏi thú vị nhất là: **"Hai đứa này có 'liên quan' gì tới nhau không? Đứa này tăng thì đứa kia tăng theo hay giảm đi?"**

## 6.1. Kỳ vọng của hàm 2 biến ngẫu nhiên
Cho $(X, Y)$ có phân phối đồng thời $f(x, y)$. Kỳ vọng của $g(X, Y)$ là:
* Rời rạc: $\mu_{g(X, Y)} = E[g(X, Y)] = \sum_{x} \sum_{y} g(x, y) f(x, y)$
* Liên tục: $\mu_{g(X, Y)} = E[g(X, Y)] = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} g(x, y) f(x, y) \, dx \, dy$

**Tính chất:**
* $E[g(X, Y) \pm h(X, Y)] = E[g(X, Y)] \pm E[h(X, Y)]$
* $E(aX + bY) = aE(X) + bE(Y)$ với $a, b \in \mathbb{R}$
* Nếu $X$ và $Y$ **độc lập** thì: $E(XY) = E(X) \cdot E(Y)$ *(nếu không độc lập thì KHÔNG được tách kiểu này nhé!)*.

* **Ví dụ 1:** Cho $(X, Y)$ có bảng phân phối đồng thời:

| $X \backslash Y$ | $0$ | $1$ | $2$ |
| :---: | :---: | :---: | :---: |
| **$0$** | $0,1$ | $0,2$ | $0,2$ |
| **$1$** | $0,05$ | $0,1$ | $0,1$ |
| **$2$** | $0,05$ | $0,2$ | $0$ |

Tính kỳ vọng của $g(X, Y) = XY$.
* **Ví dụ 2:** Tính $E\left(\frac{Y}{X}\right)$ biết hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} \frac{x(1 + 3y^2)}{4}, & (x; y) \in (0; 2) \times (0; 1) \\ 0, & (x; y) \notin (0; 2) \times (0; 1) \end{cases}$$

---

## 6.2. Covariance (Hiệp phương sai) — Đo chiều hướng "đồng điệu"

$$\sigma_{XY} = E[(X - \mu_X)(Y - \mu_Y)]$$

**Công thức tính nhanh (dùng thường xuyên):**
$$\sigma_{XY} = E(XY) - \mu_X \mu_Y$$
*(trong đó $\mu_X$ tính theo biên duyên $g(x)$ của $X$, còn $\mu_Y$ tính theo biên duyên $h(y)$ của $Y$).*

**Hiểu nôm na dấu của Covariance:**
* $\sigma_{XY} > 0$ (**Quan hệ thuận**): $X$ tăng thì $Y$ có xu hướng tăng theo (học càng chăm thì điểm càng cao; chạy quảng cáo càng nhiều thì đơn càng nổ).
* $\sigma_{XY} < 0$ (**Quan hệ nghịch**): $X$ tăng thì $Y$ có xu hướng giảm (cày game càng khuya thì sáng hôm sau càng dễ ngủ quên cúp tiết).
* **Lưu ý kinh điển:** Nếu $X$ và $Y$ độc lập thì chắc chắn $\sigma_{XY} = 0$. Nhưng ngược lại $\sigma_{XY} = 0$ thì **chưa chắc** $X$ và $Y$ đã độc lập đâu nhé!

* **Ví dụ 1:** Tìm Covariance của $X$ và $Y$ ở bảng phân phối mục 6.1.
* **Ví dụ 2:** Tỉ lệ $X$ nam VĐV và tỉ lệ $Y$ nữ VĐV hoàn thành giải marathon có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} 8xy, & (x, y) \in [0; 1] \times [0; x] \\ 0, & (x, y) \notin [0; 1] \times [0; x] \end{cases}$$
  Tìm Covariance của $X$ và $Y$.

---

## 6.3. Hệ số tương quan — Thước đo chuẩn hóa từ $-1$ đến $1$

Nhược điểm của Covariance là nó bị phụ thuộc vào đơn vị đo (tính bằng mét ra số nhỏ, đổi sang milimet tự dưng số to gấp triệu lần, không biết thế là mạnh hay yếu!). Để khắc phục, ta chia Covariance cho tích hai độ lệch chuẩn để đưa về một **thang điểm chuẩn từ $-1$ đến $1$** — gọi là **Hệ số tương quan**:
$$\rho_{XY} = \frac{\sigma_{XY}}{\sigma_X \sigma_Y}$$
*(với $\sigma_X = \sqrt{E(X^2) - \mu_X^2}$ và $\sigma_Y = \sqrt{E(Y^2) - \mu_Y^2}$).*

**Đọc vị chỉ số $\rho_{XY}$:**
* Không phụ thuộc đơn vị đo, luôn nằm gọn trong $[-1; 1]$.
* Càng gần $+1$: quan hệ tuyến tính thuận càng khăng khít.
* Càng gần $-1$: quan hệ tuyến tính nghịch càng rõ rệt.
* $\rho_{XY} = 0$: không tương quan tuyến tính với nhau.
* $\rho_{XY} = \pm 1$: phụ thuộc tuyến tính tuyệt đối, tức là vẽ lên đồ thị chúng nằm thẳng tắp trên một đường thẳng $X = a + bY$.

**Ví dụ:**
* **Ví dụ 1:** Tìm hệ số tương quan của $X$ và $Y$ từ bảng ở mục 6.1.
* **Ví dụ 2:** Cho $(X, Y)$ có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} x + y, & (x, y) \in [0; 1] \times [0; 1] \\ 0, & (x, y) \notin [0; 1] \times [0; 1] \end{cases}$$
  Tìm Covariance và hệ số tương quan của $X$ và $Y$.
* **Ví dụ 3:** Cho $(X, Y)$ có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} e^{-(x+y)}, & x > 0, y > 0 \\ 0, & \text{khác} \end{cases}$$
  Tìm hệ số tương quan của $X$ và $Y$.
* **Ví dụ 4:** Hai xạ thủ $A$ và $B$ cùng bắn vào bia, xác suất trúng lần lượt là $0,8$ và $0,6$. $A$ bắn 2 viên, $B$ bắn 1 viên. Gọi $X, Y$ là số viên trúng của $A$ và $B$.
  a) Tìm phân phối xác suất đồng thời của $(X, Y)$.
  b) Tính Covariance và hệ số tương quan của $X$ và $Y$.

### Bài tập về nhà
$13, 15 \text{ (tr. 118)}; 8 \text{ (tr. 128)}; 21 \text{ (tr. 129)}; 2 \text{ (tr. 130)}$.

---

# Bài 7: MỘT SỐ PHÂN PHỐI XÁC SUẤT MỘT CHIỀU THƯỜNG GẶP

Trong đời thực, có những mô hình ngẫu nhiên cứ lặp đi lặp lại hoài ở khắp mọi nơi. Thay vì lần nào cũng phải tự lập bảng hay tính tích phân lại từ đầu, các nhà toán học đã đóng gói sẵn thành **3 "mẫu chuẩn" cực kỳ phổ biến**: Nhị thức, Siêu bội và Chuẩn.

## 7.1. Phân phối nhị thức — Đếm số lần "trúng" khi thử lặp lại nhiều lần

* **Phép thử Bernoulli:** Là một lần thử mà chỉ có đúng 2 kết quả: **Thành công** (được/trúng/đạt) hoặc **Thất bại** (tạch/trượt/lỗi). Ví dụ: tung đồng xu, bắn 1 phát súng, người dùng click hoặc không click quảng cáo.
* **Quá trình Bernoulli:** Làm đi làm lại $n$ lần phép thử đó một cách **độc lập**, xác suất thành công mỗi lần đều y hệt nhau bằng $p$ (và thất bại là $q = 1 - p$).

**Định nghĩa phân phối nhị thức:**  
Gọi $X$ là **số lần thành công** trong $n$ lần thử đó → $X$ tuân theo phân phối Nhị thức, ký hiệu $X \sim b(x; n, p)$:
$$b(x; n, p) = C_n^x p^x q^{n-x}, \quad x = 0, 1, 2, \dots, n$$

> **Liên hệ thực tế:** Bạn gửi $n = 20$ email chào hàng (hoặc chạy $n = 20$ test case tự động độc lập), xác suất thành công mỗi cái là $p$. Số lượng email được phản hồi chính là phân phối Nhị thức!

**Mẹo tra bảng:**
* $P(X = x_0) = b(x_0; n, p)$
* $P(X \le r) = \sum_{x=0}^{r} b(x; n, p)$ đã được tính sẵn trong **Bảng A.1** (cho $n = 1 \dots 20$ và $p$ từ $0,1$ đến $0,9$).

**Kỳ vọng và Phương sai (thuộc lòng luôn cho nhanh!):**
$$\mu = E(X) = np \quad \text{và} \quad D(X) = \sigma^2 = npq$$

* **Ví dụ 1:** Xác suất một bệnh nhân sống sót sau khi mắc một căn bệnh hiếm về máu là $0,4$. Biết có 15 người mắc bệnh, tìm xác suất để:
  a) có ít nhất 10 người sống sót;
  b) có từ 2 đến 8 người sống sót;
  c) có đúng 5 người sống sót;
  d) trung bình có bao nhiêu bệnh nhân sống sót?

---

## 7.2. Phân phối siêu bội — Bốc một nắm cùng lúc (Không hoàn lại!)

Khác với Nhị thức (mỗi lần thử độc lập, tỷ lệ $p$ không đổi), ở **Siêu bội** bạn có một kho hữu hạn $N$ món đồ (trong đó có $k$ món "xịn/thành công" và $N - k$ món còn lại), rồi bạn **bốc một nắm $n$ món cùng lúc** (không bỏ lại).

**Định nghĩa:**  
Gọi $X$ là số phần tử thành công trong $n$ phần tử bốc ra → $X \sim h(x; N, n, k)$:
$$P(X = x) = h(x; N, n, k) = \begin{cases} \frac{C_k^x C_{N-k}^{n-x}}{C_N^n}, & \text{khi } x = 0, 1, 2, \dots, n \\ 0, & \text{khi } x \ne 0, 1, 2, \dots, n \end{cases}$$

> **Phân biệt Nhị thức vs Siêu bội trong 3 giây:**
> * Bốc **có hoàn lại** (hoặc kho khổng lồ, cho sẵn xác suất $p$ mỗi lần) → **Nhị thức**.
> * Bốc **không hoàn lại** (bốc cùng lúc $n$ món từ tổng $N$ món cụ thể) → **Siêu bội**.

**Kỳ vọng và Phương sai:**
$$\mu = \frac{nk}{N}; \quad \sigma^2 = \frac{N - n}{N - 1} \cdot \frac{nk}{N} \left(1 - \frac{k}{N}\right)$$

* **Ví dụ:** Một hộp có 10 bóng xanh, 3 bóng đỏ, 7 bóng vàng. Lấy ngẫu nhiên cùng lúc 5 quả. Tìm xác suất để:
  a) Có đúng 3 bóng xanh.
  b) Có ít nhất 2 bóng xanh.
  c) Trung bình lấy được bao nhiêu quả xanh?

---

## 7.3. Phân phối chuẩn — "Vua của các phân phối" (Đường cong hình chuông)

Nếu bạn vẽ biểu đồ chiều cao sinh viên toàn trường, điểm thi đại học, hay thời gian xử lý một request trên server, bạn sẽ thấy một hiện tượng kỳ diệu: phần lớn số liệu tập trung dày đặc ở giữa (quanh giá trị trung bình $\mu$), còn cực cao hay cực thấp thì rất ít, tạo thành một **hình quả chuông đối xứng tuyệt đẹp**. Đó chính là **Phân phối chuẩn**!

**Định nghĩa 1 (Phân phối chuẩn tổng quát):**  
$X \sim n(x; \mu, \sigma)$ có hàm mật độ:
$$n(x; \mu, \sigma) = \frac{1}{\sigma \sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}, \quad -\infty < x < +\infty$$
* Kỳ vọng: $E(X) = \mu$ (vị trí đỉnh chuông).
* Phương sai: $D(X) = \sigma^2$ (độ "bè" hay "nhọn" của quả chuông — $\sigma$ càng nhỏ chuông càng nhọn và gọn).

**Định nghĩa 2 (Phân phối chuẩn tắc — Phiên bản "quy chuẩn hóa"):**  
Vì mỗi bài toán có $\mu$ và $\sigma$ khác nhau nên không thể in cả triệu bảng tra được. Người ta chọn ra một bản mẫu chuẩn duy nhất có $\mu = 0, \sigma = 1$, gọi là **phân phối chuẩn tắc**, ký hiệu $Z \sim n(z; 0, 1)$:
$$n(z; 0, 1) = \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}, \quad -\infty < z < +\infty$$

**Cây cầu "chuẩn hóa" biến mọi $X$ về $Z$ để tra Bảng A.3:**
$$\text{Nếu } X \sim n(x; \mu, \sigma) \implies Z = \frac{X - \mu}{\sigma} \sim n(z; 0, 1)$$

### Tính xác suất bằng diện tích dưới đường cong chuẩn
* Với $X \sim n(x; \mu, \sigma)$:
  $$P(x_1 < X < x_2) = \int_{x_1}^{x_2} n(x; \mu, \sigma) \, dx = \frac{1}{\sigma \sqrt{2\pi}} \int_{x_1}^{x_2} e^{-\frac{(x-\mu)^2}{2\sigma^2}} \, dx$$
* Thực tế ta **không ngồi tính tích phân tay** đâu! Ta chuyển $X$ sang $Z$ rồi tra **Bảng A.3** (bảng cho sẵn giá trị diện tích bên trái $P(Z < z)$).

**Ví dụ:**
* **Ví dụ 1:** Cho $Z \sim n(z; 0, 1)$. Hãy:
  a) Tìm $P(Z < 1.75)$
  b) Tìm $z$ sao cho $P(Z < z) = 0.975$
  c) Tìm $z_{\alpha/2}$ sao cho $P(Z > z_{\alpha/2}) = \alpha/2$ với $\alpha = 0.04$
  d) Tìm $k$ sao cho $P(Z > k) = 0,3015$
  e) Tìm $k$ sao cho $P(k < Z < -0,18) = 0,4197$
* **Ví dụ 2:** Cho $X$ có phân phối chuẩn với trung bình $30$, độ lệch chuẩn $5$:
  a) Tìm xác suất $X > 36$.
  b) Tìm $P(X \ge 25)$.
  c) Tìm $k$ sao cho $P(X < k) = 0,98$.
  d) Tìm $x$ sao cho phần diện tích bên trái $x$ dưới đường cong chuẩn là $15\%$.
* **Ví dụ 3 (Ứng dụng bảo hành thực tế):** Một loại bóng đèn có tuổi thọ tuân theo phân phối chuẩn với trung bình $800\text{h}$, độ lệch chuẩn $40\text{h}$.
  a) Tìm xác suất để bóng đèn có tuổi thọ từ $778\text{h}$ đến $834\text{h}$.
  b) Công ty cần đặt thời gian bảo hành là bao nhiêu giờ để chỉ phải đổi trả cho nhiều nhất $11,2\%$ tổng số bóng?
  c) Trong $1000$ bóng, ước tính có bao nhiêu bóng loại A (tuổi thọ từ $890\text{h}$ trở lên)?

### Bài tập về nhà
$3 \text{ (tr. 127)}; 4 \text{ (tr. 130)}; 4, 7, 11, 15 \text{ (tr. 140-142)}; 1, 5, 15, 16 \text{ (tr. 148-150)}; 2, 5, 10, 11, 13, 14 \text{ (tr. 178-181)}$.

---

# Bài 8: MẪU NGẪU NHIÊN & MỘT SỐ THỐNG KÊ QUAN TRỌNG

Từ Bài 1 đến Bài 7 là phần **Xác suất** (biết quy luật của cả tổng thể → dự đoán kết quả).  
Từ Bài 8 trở đi, ta bước sang phần **Thống kê** (đi ngược lại: chỉ có một ít dữ liệu thu thập được → suy đoán ngược ra quy luật của cả tổng thể!).

## 8.1. Tổng thể và Mẫu — "Nếm một thìa canh để đoán cả nồi"

Bạn nấu một nồi canh to đùng, làm sao biết mặn hay nhạt? Chắc chắn bạn không uống hết cả nồi, mà chỉ cần khuấy đều lên rồi **múc một thìa nếm thử**. Thống kê hoạt động đúng như vậy:
* **Tổng thể:** Cả nồi canh — tập hợp **tất cả** các đối tượng ta quan tâm (ví dụ: toàn bộ sinh viên Việt Nam, toàn bộ bóng đèn nhà máy sản xuất). Tổng thể có trung bình thật là $\mu$ và phương sai thật là $\sigma^2$ (thường ta không biết vì không thể đo hết cả tổng thể).
* **Mẫu & Cỡ mẫu ($n$):** Thìa canh bạn múc ra — một tập con gồm $n$ đối tượng lấy từ tổng thể.
* **Mẫu ngẫu nhiên:** Phải "khuấy đều rồi múc" — tức chọn ngẫu nhiên, khách quan và các quan sát độc lập nhau.

Một mẫu cỡ $n$ có thể cho dưới dạng dãy số rời $X_1, X_2, \dots, X_n$ hoặc gom gọn vào **bảng tần số**:

| $X$ | $x_1$ | $x_2$ | $\dots$ | $x_k$ |
| :--- | :---: | :---: | :---: | :---: |
| **Tần số** | $n_1$ | $n_2$ | $\dots$ | $n_k$ |

với tổng cỡ mẫu $n = n_1 + n_2 + \dots + n_k$.

---

## 8.2. Một số thống kê quan trọng

**Định nghĩa:** *Thống kê* đơn giản là một con số tính ra từ dữ liệu mẫu (như trung bình mẫu, phương sai mẫu...).

### Trung bình mẫu và Phương sai mẫu
Từ mẫu $X_1, X_2, \dots, X_n$:
* **Trung bình mẫu:**
  $$\overline{X} = \frac{\sum_{i=1}^{n} X_i}{n}, \quad \text{giá trị cụ thể: } \overline{x} = \frac{\sum_{i=1}^{n} x_i}{n}$$
* **Phương sai mẫu:** *(Nhớ mẫu số là $n - 1$, KHÔNG phải $n$ nhé!)*
  $$S^2 = \frac{\sum_{i=1}^{n} (X_i - \overline{X})^2}{n - 1}, \quad \text{giá trị cụ thể: } s^2 = \frac{\sum_{i=1}^{n} (x_i - \overline{x})^2}{n - 1}$$
* **Độ lệch chuẩn mẫu:** $s = \sqrt{s^2}$.

**Phân biệt rạch ròi kẻo nhầm lẫn khi làm bài:**
* **Của Tổng thể** (chữ Hy Lạp): Trung bình $\mu$, phương sai $\sigma^2$.
* **Của Mẫu** (chữ Latin): Trung bình $\overline{x}$, phương sai $s^2$.

**Ví dụ:**
* **Ví dụ 1:** Một thanh tra thực phẩm kiểm tra ngẫu nhiên 7 hộp cá ngừ cùng hãng để đo phần trăm tạp chất lạ: $1,8; 2,1; 1,7; 1,6; 0,9; 2,7$ và $1,8$. Tính trung bình mẫu, phương sai mẫu. *(ĐS: $\overline{x} = 1,8; s = 0,5416; s^2 = 0,2933$)*.
* **Ví dụ 2:** Cân thử trọng lượng (gam) của 100 quả trứng gà thu được bảng:

| Khối lượng | $150$ | $160$ | $165$ | $170$ | $180$ | $185$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Số quả** | $4$ | $16$ | $25$ | $30$ | $15$ | $10$ |

Tính $\overline{x}; s$. *(ĐS: $\overline{x} = 169,35; s = 8,7229$)*.

---

## 8.3. Quy luật phân phối của trung bình mẫu

Mỗi lần bạn múc một thìa canh khác nhau (lấy một mẫu khác nhau), $\overline{x}$ sẽ hơi khác nhau một chút. Vậy $\overline{X}$ biến thiên theo quy luật nào?

### 1) Tổng thể đã chuẩn sẵn (mọi cỡ mẫu $n$)
Nếu tổng thể gốc là phân phối chuẩn $(\mu, \sigma^2)$, thì $\overline{X}$ cũng chuẩn với trung bình $\mu$ và phương sai thu nhỏ lại $n$ lần thành $\frac{\sigma^2}{n}$ (mẫu càng to thì trung bình mẫu càng ít dao động!):
$$Z = \frac{\overline{X} - \mu}{\sigma / \sqrt{n}} \sim n(z; 0, 1)$$

### 2) Định lý Giới hạn Trung tâm — "Phép màu" của Thống kê!
Kể cả khi tổng thể gốc có hình thù kỳ dị thế nào đi nữa (không cần biết nó có chuẩn hay không), chỉ cần cỡ mẫu **đủ lớn ($n \ge 30$)**, thì trung bình mẫu $\overline{X}$ vẫn tự động tuân theo phân phối chuẩn:
$$Z = \frac{\overline{X} - \mu}{\sigma / \sqrt{n}} \sim n(z; 0, 1) \quad \text{khi } n \ge 30$$

### 3) Phân phối Student ($t$) — Khi cỡ mẫu nhỏ và không biết $\sigma$
Thực tế ta rất hiếm khi biết sẵn độ lệch chuẩn tổng thể $\sigma$, nên phải lấy tạm độ lệch chuẩn mẫu $s$ thay vào. Lúc này (khi tổng thể chuẩn/xấp xỉ chuẩn), thống kê:
$$T = \frac{\overline{X} - \mu}{s / \sqrt{n}}$$
có **phân phối Student ($t$)** với bậc tự do $v = n - 1$. Giá trị $t_\alpha$ tra ở **Bảng A.4** sao cho $P(T > t_\alpha) = \alpha$.

---

## 8.4. Mẹo bấm máy tính Casio tính $\overline{x}, s$ trong 15 giây

Đi thi mà ngồi cộng tay 100 quả trứng thì hết giờ mất! Hãy dùng ngay chế độ Thống kê của Casio:

### Dòng Casio fx-500MS / 570MS
* **Bước 1:** Xóa dữ liệu cũ: `SHIFT` `MODE` `3` `=`
* **Bước 2:** Vào chế độ SD: `MODE` `2` (500MS) hoặc `MODE` `MODE` `2` (570MS)
* **Bước 3:** Nhập số liệu:
  * Dãy số rời: `X1 M+ X2 M+ ... Xn M+`
  * Bảng tần số: `X1 ; n1 M+ X2 ; n2 M+ ... Xk ; nk M+`
* **Bước 4:** Lấy kết quả:
  * `SHIFT` `S-VAR` `1` `=` $\rightarrow \overline{x}$
  * `SHIFT` `S-VAR` `3` `=` $\rightarrow s$; bấm tiếp `x^2` `=` $\rightarrow s^2$
  * `SHIFT` `S-SUM` `1` `=` $\rightarrow \sum x_i^2$
  * `SHIFT` `S-SUM` `2` `=` $\rightarrow \sum x_i$
  * `SHIFT` `S-SUM` `3` `=` $\rightarrow n$

### Dòng Casio fx-500ES / 570ES / VN-PLUS
* **Bước 1:** Bật/tắt cột tần số (Frequency): `SHIFT` `MODE` `▼` `4` (`4: STAT`). Chọn `1` (`ON`) nếu đề cho bảng tần số; chọn `2` (`OFF`) nếu đề cho dãy số rời.
* **Bước 2:** Vào chế độ STAT: `MODE` `3` (`3: STAT`) $\rightarrow$ `1` (`1-VAR`).
* **Bước 3:** Gõ số liệu vào bảng, xong bấm `AC`.
* **Bước 4:** Gọi kết quả ra:
  * `SHIFT` `STAT` `5` (`Var`) $\rightarrow$ `1` `=` ($n$); `2` `=` ($\overline{x}$); `4` `=` ($s$).
  * `SHIFT` `STAT` `4` (`Sum`) $\rightarrow$ `1` `=` ($\sum x_i^2$); `2` `=` ($\sum x_i$).

---

# Bài 9: BÀI TOÁN ƯỚC LƯỢNG TRUNG BÌNH

## 9.1. Ước lượng điểm và Ước lượng khoảng

Hỏi bạn một câu: Nếu muốn đoán điểm trung bình môn XSTK của toàn trường, bạn thấy câu trả lời nào "chắc ăn" hơn?
* **Ước lượng điểm:** *"Tôi đoán đúng chằn chặn là $7.25$ điểm!"* → Rất gọn, nhưng xác suất đoán trúng phóc $100\%$ gần như bằng $0$.
  * Về toán học: Dùng 1 con số duy nhất $\hat{\theta}$ từ mẫu để đại diện cho tham số tổng thể $\theta$ (như lấy $\overline{x}$ đoán $\mu$, lấy $\hat{p} = \frac{x}{n}$ đoán tỷ lệ $p$).
* **Ước lượng khoảng (Khoảng tin cậy):** *"Tôi tin chắc $95\%$ điểm trung bình toàn trường nằm trong khoảng từ $7.0$ đến $7.5$!"* → An toàn hơn hẳn và cho biết luôn mức độ sai số!
  * Về toán học: Với mức ý nghĩa $\alpha \in (0; 1)$, khoảng $(\hat{\Theta}_L; \hat{\Theta}_U)$ là khoảng tin cậy $(1 - \alpha)100\%$ cho $\theta$ nếu:
    $$P(\hat{\Theta}_L < \theta < \hat{\Theta}_U) = 1 - \alpha$$
    *(với $1 - \alpha$ là hệ số tin cậy, ví dụ độ tin cậy $95\% \Rightarrow 1 - \alpha = 0,95 \Rightarrow \alpha = 0,05$).*

---

## 9.2. Ước lượng cho một kỳ vọng ($\mu$)

Cấu trúc của mọi khoảng tin cậy đều siêu dễ nhớ:
$$\text{Giá trị mẫu } (\overline{x}) \pm \text{Sai số } (\varepsilon)$$

### 9.2.1. Trường hợp 1: Đã biết sẵn $\sigma$ của tổng thể
* **Khoảng tin cậy $(1 - \alpha)100\%$:**
  $$\overline{x} - z_{\alpha/2} \frac{\sigma}{\sqrt{n}} < \mu < \overline{x} + z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$
  *(trong đó $z_{\alpha/2}$ tra **Bảng A.3** sao cho $P(Z < z_{\alpha/2}) = 1 - \frac{\alpha}{2}$).*
* **Sai số ước lượng:** $|\overline{x} - \mu| < \varepsilon = z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$
* **Muốn sai số không vượt quá $\varepsilon$, cần khảo sát ít nhất bao nhiêu mẫu?**
  $$n = \left[ \left(\frac{z_{\alpha/2} \sigma}{\varepsilon}\right)^2 \right] + 1$$
  *(với $[a]$ là phần nguyên của $a$ — luôn làm tròn lên cho chắc ăn!).*

* **Ví dụ 1:** Đo hàm lượng kẽm ở 35 vị trí trên một dòng sông thấy trung bình là $2,5\text{ g/ml}$. Biết độ lệch chuẩn tổng thể là $0,3$.
  a) Tìm khoảng tin cậy $95\%$ cho hàm lượng kẽm trung bình của dòng sông. *(ĐS: $2.4006 < \mu < 2.5994$)*
  b) Tìm khoảng tin cậy $98\%$. *(ĐS: $2.3818 < \mu < 2.6182$)* *(Thấy không: muốn tin cậy cao hơn $98\%$ thì khoảng phải nới rộng ra!)*
  c) Tìm sai số khi ước lượng khoảng $95\%$. *(ĐS: $|\overline{x} - \mu| < 0.0994$)*
  d) Muốn với độ tin cậy $95\%$ mà sai số không vượt quá $0,05$, cần lấy ít nhất bao nhiêu mẫu nước? *(ĐS: $n = 139$)*.

### 9.2.2. Trường hợp 2: Chưa biết $\sigma$ (Phải dùng tạm $s$ tính từ mẫu)

Chia làm 2 nhánh dựa vào cỡ mẫu $n$:

#### 1) Cỡ mẫu nhỏ ($n < 30$, tổng thể chuẩn/xấp xỉ chuẩn) → Dùng bảng Student $t$ (Bảng A.4)
$$\overline{x} - t_{\alpha/2} \frac{s}{\sqrt{n}} < \mu < \overline{x} + t_{\alpha/2} \frac{s}{\sqrt{n}}$$
*(tra $t_{\alpha/2}$ ở **Bảng A.4** với bậc tự do $v = n - 1$).*
* **Sai số:** $|\overline{x} - \mu| < \varepsilon = t_{\alpha/2} \frac{s}{\sqrt{n}}$.

#### 2) Cỡ mẫu lớn ($n \ge 30$) → Dùng bảng Chuẩn $z$ (Bảng A.3)
$$\overline{x} - z_{\alpha/2} \frac{s}{\sqrt{n}} < \mu < \overline{x} + z_{\alpha/2} \frac{s}{\sqrt{n}}$$
* **Sai số:** $|\overline{x} - \mu| < \varepsilon = z_{\alpha/2} \frac{s}{\sqrt{n}}$.

**Ví dụ:**
* **Ví dụ 1:** Một mẫu từ tổng thể xấp xỉ chuẩn có số liệu: $9,8; 10,2; 10,4; 9,8; 10,0; 10,2$ và $9,6$. Tìm khoảng tin cậy $95\%$ cho trung bình tổng thể. *(ĐS: $9.7384 < \mu < 10.2616; s = 0,2828, \overline{x} = 10,0$)*.
* **Ví dụ 2:** Kiểm tra một lô trứng gà tại cơ sở ấp trứng Bắc Ninh:

| Khối lượng (gam) | $155$ | $160$ | $165$ | $170$ | $180$ | $185$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Số quả** | $10$ | $15$ | $35$ | $20$ | $14$ | $6$ |

Tìm khoảng tin cậy $98\%$ cho khối lượng trung bình trứng gà ở đây. *(ĐS: $165.6225 < \mu < 169.4758; \overline{x} = 167,55; s = 8,2724$)*.

---

## 9.3. Khoảng tin cậy cho hiệu hai trung bình ($\mu_1 - \mu_2$)

Ứng dụng cực hay trong đời thực: **So sánh 2 nhóm với nhau** (Ví dụ: Tốc độ tải web bản mới so với bản cũ, điểm trung bình lớp A so với lớp B).
* Nếu khoảng tin cậy của $\mu_1 - \mu_2$ nằm hoàn toàn ở phần **dương** ($>0$) → nhóm 1 hơn hẳn nhóm 2.
* Nếu nằm hoàn toàn ở phần **âm** ($<0$) → nhóm 1 kém hơn nhóm 2.
* Nếu chứa số **$0$** → chưa đủ cơ sở bảo hai nhóm khác nhau.

### 9.3.1. Khi đã biết $\sigma_1; \sigma_2$
$$(\overline{x}_1 - \overline{x}_2) - z_{\alpha/2} \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + z_{\alpha/2} \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}$$
*(Lưu ý: Nếu $n_1 < 30$ hoặc $n_2 < 30$ thì tổng thể cần xấp xỉ chuẩn).*

* **Ví dụ:** Hai tổng thể $A, B$ có độ lệch chuẩn lần lượt là $6$ và $8$. Mẫu từ $A$ ($n_1 = 50$) có $\overline{x}_1 = 39$; mẫu từ $B$ ($n_2 = 75$) có $\overline{x}_2 = 42$. Tìm khoảng tin cậy $96\%$ cho $\mu_1 - \mu_2$. *(ĐS: $-8,5714 < \mu_1 - \mu_2 < -3,4286$)*.

### 9.3.2. Khi chưa biết $\sigma_1; \sigma_2$ nhưng giả sử $\sigma_1^2 = \sigma_2^2$

#### 1) Cỡ mẫu nhỏ ($n_1 < 30$ hoặc $n_2 < 30$) → Dùng bảng $t$ và phương sai gộp $s_p$
$$(\overline{x}_1 - \overline{x}_2) - t_{\alpha/2} s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + t_{\alpha/2} s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}$$
với $t_{\alpha/2}$ tra **Bảng A.4** theo bậc tự do $v = n_1 + n_2 - 2$, và:
$$s_p = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}$$

#### 2) Cỡ mẫu lớn ($n_1 \ge 30$ và $n_2 \ge 30$) → Dùng bảng $z$
$$(\overline{x}_1 - \overline{x}_2) - z_{\alpha/2} \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + z_{\alpha/2} \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

**Ví dụ:**
* **Ví dụ 1:** Mẫu từ $A$: $n_1 = 12, \overline{x}_1 = 3,11, s_1 = 0,771$. Mẫu từ $B$: $n_2 = 10, \overline{x}_2 = 2,04, s_2^2 = 0,2007$. Tìm khoảng tin cậy $90\%$ cho hiệu trung bình của $A$ và $B$. *(ĐS: $0,5929 < \mu_1 - \mu_2 < 1,5471$)*.
* **Ví dụ 2:** Điểm Toán của học sinh 2 trường $A$ và $B$:
  * $A$: $7.5; 5.0; 7.0; 7.5; 8.0; 9.5; 9.5; 9.0; 9.0$
  * $B$: $8.5; 9.5; 7.5; 3.5; 4.5; 8.5; 10.0; 9.0; 9.5$
  Tìm khoảng tin cậy $97\%$ cho hiệu trung bình điểm Toán hai trường. *(ĐS: $-0,2080 < \mu_1 - \mu_2 < 1,2080$)*.

### Bài tập về nhà
* Khoảng tin cậy cho 1 trung bình: $4, 6, 8, 10, 13, 15 \text{ (tr. 278-279)}$
* Khoảng tin cậy cho hiệu hai trung bình: $1, 4, 6, 7, 8, 9 \text{ (tr. 290-291)}$

---

# Bài 10: BÀI TOÁN ƯỚC LƯỢNG TỶ LỆ

Không phải lúc nào ta cũng đo chiều cao hay điểm số (trung bình). Rất nhiều khi ta muốn ước lượng **tỷ lệ phần trăm (%)**: tỷ lệ người dùng bấm mua hàng, tỷ lệ sinh viên có việc làm ngay khi ra trường, tỷ lệ hàng lỗi trên dây chuyền...

## 10.1. Ước lượng cho một tỷ lệ — Cỡ mẫu lớn ($n \ge 30$)

Khảo sát $n$ đối tượng, đếm được $x$ đối tượng có tính chất ta quan tâm.
* Tỷ lệ mẫu (ước lượng điểm): $\hat{p} = \frac{x}{n}$, và phần còn lại $\hat{q} = 1 - \hat{p}$.

* **Khoảng tin cậy $(1 - \alpha)100\%$ cho tỷ lệ thật $p$:**
  $$\hat{p} - z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}} < p < \hat{p} + z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}}$$
* **Khi đã biết (hoặc có khảo sát thử) $\hat{p}$:**
  * Sai số: $|\hat{p} - p| < \varepsilon = z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}}$
  * Cỡ mẫu tối thiểu để sai số $\le \varepsilon$: $n = \left[ \frac{z_{\alpha/2}^2 \hat{p}\hat{q}}{\varepsilon^2} \right] + 1$
* **Khi chưa biết gì về $\hat{p}$ (phải chọn kịch bản "xấu nhất" $\hat{p}\hat{q} \le \frac{1}{4}$ để đảm bảo an toàn):**
  * Sai số: $|\hat{p} - p| < \varepsilon = \frac{z_{\alpha/2}}{2\sqrt{n}}$
  * Cỡ mẫu tối thiểu: $n = \left[ \frac{z_{\alpha/2}^2}{4\varepsilon^2} \right] + 1$

**Ví dụ:**
* **Ví dụ 1:** Khảo sát ngẫu nhiên $500$ hộ gia đình có tivi ở thành phố Hamilton (Canada) thấy $340$ hộ có xem kênh HBO.
  a) Tìm khoảng tin cậy $95\%$ cho tỷ lệ hộ xem HBO toàn thành phố.
  b) Với độ tin cậy $95\%$, sai số khi dùng $\hat{p}$ ước lượng $p$ là bao nhiêu?
  c) Muốn sai số không quá $0,02$ (độ tin cậy $95\%$), cần khảo sát ít nhất bao nhiêu hộ?
  d) Thành phố có $15.000$ hộ có tivi. Với độ tin cậy $95\%$, có tối thiểu và tối đa bao nhiêu hộ xem HBO?
* **Ví dụ 2:** Cũng câu c của Ví dụ 1, nhưng giả sử **chưa từng khảo sát trước** (chưa biết $\hat{p}$), thì cần cỡ mẫu bao nhiêu?
* **Ví dụ 3:** Gieo thử $400$ hạt giống thấy $20$ hạt không nảy mầm.
  a) Tỷ lệ hạt không nảy mầm tối đa là bao nhiêu (độ tin cậy $96\%$)?
  b) Muốn sai số thấp hơn $0,05$ thì cần gieo thử ít nhất bao nhiêu hạt?

---

## 10.2. Ước lượng cho hiệu hai tỷ lệ — Cỡ mẫu lớn ($n_1 \ge 30, n_2 \ge 30$)

Cực kỳ phổ biến trong **A/B Testing** (so sánh tỷ lệ chuyển đổi giữa nút màu xanh và nút màu đỏ, hay tỷ lệ lỗi quy trình mới so với quy trình cũ!).

Ước lượng điểm: $\hat{p}_1 - \hat{p}_2 = \frac{x_1}{n_1} - \frac{x_2}{n_2}$.

* **Khoảng tin cậy $(1 - \alpha)100\%$ cho $p_1 - p_2$:**
  $$(\hat{p}_1 - \hat{p}_2) - z_{\alpha/2} \sqrt{\frac{\hat{p}_1 \hat{q}_1}{n_1} + \frac{\hat{p}_2 \hat{q}_2}{n_2}} < p_1 - p_2 < (\hat{p}_1 - \hat{p}_2) + z_{\alpha/2} \sqrt{\frac{\hat{p}_1 \hat{q}_1}{n_1} + \frac{\hat{p}_2 \hat{q}_2}{n_2}}$$

**Ví dụ:**
* **Ví dụ 1:** Quy trình cũ làm $1500$ sản phẩm có $75$ phế phẩm; quy trình mới làm $2000$ sản phẩm có $80$ phế phẩm. Tìm khoảng tin cậy $90\%$ cho hiệu tỷ lệ phế phẩm 2 quy trình và cho biết cải tiến mới có thực sự hiệu quả hơn không?
* **Ví dụ 2:** Năm 1999, khảo sát $1500$ nam giới thấy $43\%$ hút thuốc. Sau 5 năm tuyên truyền, khảo sát $1000$ người thấy còn $38\%$. Với độ tin cậy $95\%$, ước lượng tỷ lệ hút thuốc đã giảm đi bao nhiêu?
* **Ví dụ 3:** Quay lại bảng trứng gà Bắc Ninh ở Bài 9 (Ví dụ 2). Tìm khoảng tin cậy $96\%$ cho tỷ lệ trứng đạt chuẩn (khối lượng từ $160\text{g}$ đến $170\text{g}$).

### Bài tập về nhà
$1, 3, 7, 8, 14, 15, 17, 18, 19 \text{ (tr. 299-300)}$.

---

# Bài 11: KIỂM ĐỊNH GIẢ THUYẾT VỀ TRUNG BÌNH

## 11.1. Kiểm định giả thuyết là gì? — Hãy nghĩ như một "Phiên tòa"!

Trong cuộc sống, có rất nhiều lời quảng cáo hay tuyên bố khiến ta nghi ngờ: *"Hãng bảo pin điện thoại này trụ được trung bình 12 tiếng, nhưng mình test thử 20 máy thấy trung bình chỉ được 11,2 tiếng. Liệu hãng có nói quá không, hay do mình xui bốc trúng mấy máy hơi yếu?"*

Kiểm định giả thuyết giống hệt một **phiên tòa xét xử**:
* **Giả thuyết gốc ($H_0$ — "Bị cáo vô tội"):** Giả sử lời tuyên bố ban đầu (hoặc trạng thái mặc định) là **đúng** (luôn chứa dấu "$=$").
* **Đối thuyết ($H_1$ — "Bị cáo có tội"):** Điều ta đang nghi ngờ hoặc muốn chứng minh ngược lại (chứa dấu $\ne, >$ hoặc $<$).
* **Chỉ tiêu kiểm định & Miền bác bỏ ($D$):** Ta thu thập dữ liệu mẫu làm "bằng chứng", tính ra một con số (chỉ tiêu kiểm định). Nếu con số này quá bất thường — rơi lọt vào **miền bác bỏ $D$** — ta kết luận **bác bỏ $H_0$, chấp nhận $H_1$** (đủ bằng chứng kết tội!). Ngược lại, chưa đủ bằng chứng thì tạm chấp nhận $H_0$.
* **Hai loại "án oan" (Sai lầm) và Mức ý nghĩa ($\alpha$):**
  * **Sai lầm loại I:** $H_0$ đúng mà ta lại bác bỏ (kết tội nhầm người vô tội!). Xác suất mắc lỗi này chính là **mức ý nghĩa $\alpha$** (thường cho nhỏ cỡ $1\%, 5\%$).
  * **Sai lầm loại II:** $H_0$ sai mà ta lại chấp nhận (bỏ lọt tội phạm!). Xác suất là $\beta$.

### Quy trình 5 bước giải mọi bài kiểm định (Cứ làm đúng khung này là ăn trọn điểm!)
1. **Đọc đề & gọi tên** tham số cần kiểm định ($\mu, p, \dots$), tóm tắt số liệu và chốt dạng bài.
2. **Đặt cặp giả thuyết** $H_0$ và đối thuyết $H_1$.
3. **Chọn công thức chỉ tiêu kiểm định** và bấm máy tính ra giá trị quan sát ($z$ hoặc $t$).
4. **Tra bảng** theo mức ý nghĩa $\alpha$ để tìm giá trị tới hạn và vẽ/viết ra **miền bác bỏ $D$**.
5. **So sánh & kết luận:** Giá trị quan sát có rơi vào $D$ không? Nếu CÓ → Bác bỏ $H_0$, chấp nhận $H_1$ (rồi trả lời thẳng vào câu hỏi của đề bài bằng tiếng Việt rõ ràng!).

### Phân biệt 3 kiểu miền bác bỏ $D$ (Nhìn dấu của $H_1$ là biết ngay!)
* **Kiểm định hai phía** ($H_1: \theta \ne \theta_0$, đề hỏi *"có khác không / có đúng không"*):
  $$D = (-\infty, -c_{\alpha/2}] \cup [c_{\alpha/2}, +\infty)$$
* **Kiểm định một phía bên phải** ($H_1: \theta > \theta_0$, đề hỏi *"có lớn hơn / tốt hơn / tăng không"*):
  $$D = [c_{\alpha}, +\infty)$$
* **Kiểm định một phía bên trái** ($H_1: \theta < \theta_0$, đề hỏi *"có nhỏ hơn / kém hơn / giảm không"*):
  $$D = (-\infty, -c_{\alpha}]$$

---

## 11.2. Kiểm định về một trung bình ($\mu = \mu_0$)

### 11.2.1. Khi đã biết $\sigma$
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{\overline{X} - \mu_0}{\sigma / \sqrt{n}} \implies z = \frac{\overline{x} - \mu_0}{\sigma / \sqrt{n}}$$
* Tra **Bảng A.3** tìm $z_{\alpha/2}$ (hai phía) hoặc $z_{\alpha}$ (một phía).
* **Ví dụ:** Một hãng sản xuất khẳng định dây câu của họ chịu lực trung bình $8\text{ kg}$, độ lệch chuẩn $0,5\text{ kg}$. Kiểm tra ngẫu nhiên $50$ sợi thấy trung bình chỉ đạt $7,8\text{ kg}$. Với mức ý nghĩa $0,01$, hãy kiểm định xem hãng có nói đúng không?

### 11.2.2. Khi chưa biết $\sigma$, cỡ mẫu nhỏ ($n < 30$)
* **Chỉ tiêu kiểm định:**
  $$T = \frac{\overline{X} - \mu_0}{s / \sqrt{n}} \implies t = \frac{\overline{x} - \mu_0}{s / \sqrt{n}}$$
* Tra **Bảng A.4** với bậc tự do $v = n - 1$ để tìm $t_{\alpha/2}$ hoặc $t_{\alpha}$.
* **Ví dụ:** Một báo cáo nói mỗi máy hút bụi tiêu thụ trung bình $46\text{ kWh/năm}$. Khảo sát $12$ gia đình thấy trung bình là $42\text{ kWh/năm}$ với độ lệch chuẩn $11,9\text{ kWh}$. Với mức ý nghĩa $0,05$, báo cáo đó có đáng tin không?

### 11.2.3. Khi chưa biết $\sigma$, cỡ mẫu lớn ($n \ge 30$)
* Dùng công thức $T$ (hoặc $Z$ thay $\sigma$ bằng $s$), tra **Bảng A.3** tìm $z_{\alpha/2}$ hoặc $z_{\alpha}$.
* **Ví dụ 1:** Kiểm tra ngẫu nhiên $100$ giấy báo tử ở Mỹ thấy tuổi thọ trung bình là $71,8$ năm, độ lệch chuẩn tổng thể $8,9$ năm. Với mức ý nghĩa $0,05$, có thể nói tuổi thọ trung bình hiện nay đã vượt quá $70$ năm không?
* **Ví dụ 2:** Từ bảng số liệu trứng gà ở Bài 9 (Ví dụ 2), có ý kiến cho rằng khối lượng trung bình trứng gà đạt cùng lắm $175\text{ gam}$. Ý kiến đó có chấp nhận được không ở mức ý nghĩa $0,04$?

---

## 11.3. Kiểm định cho hiệu hai trung bình ($\mu_1 - \mu_2 = d_0$)

*(Khi so sánh xem 2 tổng thể có bằng nhau không thì $d_0 = 0$).*

### 11.3.1. Khi đã biết $\sigma_1^2, \sigma_2^2$
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{(\overline{X}_1 - \overline{X}_2) - d_0}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}} \implies z = \frac{(\overline{x}_1 - \overline{x}_2) - d_0}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}}$$
* Tra **Bảng A.3** tìm $z_{\alpha/2}$ hoặc $z_{\alpha}$.
* **Ví dụ:** Mẫu 1: $n_1 = 25, \sigma_1 = 5, \overline{x}_1 = 80$. Mẫu 2: $n_2 = 6, \sigma_2 = 3, \overline{x}_2 = 75$. Với mức ý nghĩa $0,05$, kiểm định xem chất lượng hai tổng thể có sự khác biệt nào không?

### 11.3.2. Khi chưa biết $\sigma_1, \sigma_2$ nhưng giả sử $\sigma_1 = \sigma_2$
* **Chỉ tiêu kiểm định (cỡ mẫu nhỏ):**
  $$T = \frac{(\overline{X}_1 - \overline{X}_2) - d_0}{s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}} \quad \text{với } s_p = \sqrt{\frac{s_1^2(n_1 - 1) + s_2^2(n_2 - 1)}{n_1 + n_2 - 2}}$$
* Tra **Bảng A.4** với bậc tự do $v = n_1 + n_2 - 2$.
* **Ví dụ:** Test $12$ miếng kim loại loại I thấy độ mài mòn trung bình $84$, độ lệch chuẩn mẫu $4$; $10$ miếng kim loại loại II có trung bình $81$, độ lệch chuẩn mẫu $5$. Với mức ý nghĩa $0,05$, kim loại I có bị mài mòn nhiều hơn kim loại II không?

### Bài tập về nhà
* Cho một trung bình: $1, 2, 7, 8, 11 \text{ (tr. 351-352)}$
* Cho hai trung bình: $10, 14, 17, 18, 24 \text{ (tr. 352-353)}$

---

# Bài 12: KIỂM ĐỊNH CHO TỶ LỆ

Quy trình 5 bước giống hệt Bài 11, chỉ thay công thức chỉ tiêu kiểm định cho tỷ lệ!

## 12.1. Kiểm định cho một tỷ lệ (cỡ mẫu lớn)
* **Giả thuyết:** $H_0: p = p_0$; Đối thuyết $H_1: p \ne p_0$ (hoặc $p > p_0, p < p_0$).
* **Chỉ tiêu kiểm định:** *(Chú ý dưới mẫu dùng $p_0, q_0$ từ $H_0$, KHÔNG dùng $\hat{p}$ nhé!)*
  $$Z = \frac{\hat{P} - p_0}{\sqrt{\frac{p_0 q_0}{n}}} \implies z = \frac{\hat{p} - p_0}{\sqrt{\frac{p_0 q_0}{n}}} \quad (q_0 = 1 - p_0)$$
* Tra **Bảng A.3** tìm $z_{\alpha/2}$ hoặc $z_{\alpha}$.

**Ví dụ:**
* **Ví dụ 1:** Thuốc an thần cũ chỉ hiệu quả với $60\%$ bệnh nhân. Thử nghiệm thuốc mới trên $100$ người thấy $70$ người có tác dụng. Với mức ý nghĩa $0,04$, đã đủ cơ sở tin rằng thuốc mới hiệu quả hơn chưa?
* **Ví dụ 2:** Một nhà nghiên cứu khẳng định tỷ lệ mắc sốt xuất huyết ở Hà Nội nhiều nhất là $1,5\%$. Khảo sát $1000$ người thấy $20$ ca mắc. Kiểm định nhận định trên với mức ý nghĩa $0,05$.

---

## 12.2. Kiểm định cho hiệu hai tỷ lệ (cỡ mẫu lớn)
* **Giả thuyết:** $H_0: p_1 = p_2$; Đối thuyết $H_1: p_1 \ne p_2$ (hoặc $p_1 > p_2, p_1 < p_2$).
* **Chỉ tiêu kiểm định:** Vì giả sử $H_0$ đúng ($p_1 = p_2$), ta gộp chung 2 mẫu lại để tính tỷ lệ chung $\hat{p}$:
  $$Z = \frac{\hat{P}_1 - \hat{P}_2}{\sqrt{\hat{p}\hat{q}\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \implies z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}\hat{q}\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$
  với $\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}$ và $\hat{q} = 1 - \hat{p}$.

**Ví dụ:**
* **Ví dụ 1:** Có $120/200$ cử tri nội thành đồng ý xây nhà máy hóa chất, trong khi ở ngoại ô là $240/500$. Với mức ý nghĩa $0,025$, có thể cho rằng tỷ lệ đồng ý ở hai khu vực là như nhau không?
* **Ví dụ 2:** Thống kê kết quả đỗ đại học của 2 trường THPT:

| Trường | Số học sinh | Số lượng đỗ |
| :---: | :---: | :---: |
| **A** | $150$ | $120$ |
| **B** | $200$ | $165$ |

Với mức ý nghĩa $0,02$, có thể kết luận tỷ lệ đỗ đại học của trường A thấp hơn trường B không?

### Bài tập về nhà
$5, 7, 10 \text{ (tr. 360-361)}; 1, 4, 10, 12 \text{ (tr. 379-382)}$.

---

# Bài 13: HỒI QUY VÀ TƯƠNG QUAN TUYẾN TÍNH

Ở Bài 6 ta đã biết cách đo xem $X$ và $Y$ có liên quan với nhau hay không. Giờ sang Bài 13 & 14, ta làm bước xịn hơn nữa: **Vẽ ra một công thức (đường thẳng) để từ $X$ dự đoán luôn ra $Y$!**

> **Liên hệ đời thường & CNTT:** Đây chính là thuật toán đầu tiên của Machine Learning — **Linear Regression (Hồi quy tuyến tính)**! Ví dụ: dựa vào diện tích nhà ($X$) để đoán giá nhà ($Y$), hoặc dựa vào số giờ tự học ($X$) để đoán điểm thi cuối kỳ ($Y$).

## Mô hình hồi quy tuyến tính đơn
* **Đường hồi quy tổng thể (lý tưởng):** $\mu_{Y|x} = \alpha + \beta x$.
* **Mô hình thực tế:** Ngoài phần xu hướng chính $\alpha + \beta x$, đời thực luôn có nhiễu ngẫu nhiên $E$ (ví dụ: cùng diện tích nhà nhưng căn gần công viên đắt hơn căn trong ngõ):
  $$Y = \mu_{Y|x} + E = \alpha + \beta x + E$$
* **Đường hồi quy thực nghiệm (đường ta ước lượng từ dữ liệu mẫu):**
  $$\hat{y} = a + bx$$
  *(Trong đó $a$ ước lượng cho hệ số tự do $\alpha$, còn $b$ — độ dốc đường thẳng — ước lượng cho $\beta$).*

---

## 13.1. Tìm $a, b$ bằng phương pháp Bình phương tối thiểu

Chấm các điểm dữ liệu $(x_i, y_i)$ lên mặt phẳng, có vô số đường thẳng kẻ xuyên qua đám điểm đó. Đường nào là **"đẹp nhất"**?  
Đó là đường thẳng sao cho tổng bình phương khoảng cách sai lệch $e_i = y_i - \hat{y}_i$ từ các điểm thật tới đường thẳng là **nhỏ nhất có thể**:
$$SSE = \sum_{i=1}^{n} e_i^2 = \sum_{i=1}^{n} (y_i - \hat{y}_i)^2 = \sum_{i=1}^{n} (y_i - a - bx_i)^2 \longrightarrow \min$$

**Công thức tính $b$ (hệ số góc) và $a$ (hệ số tự do):**
$$b = \frac{n \sum_{i=1}^{n} x_i y_i - \left(\sum_{i=1}^{n} x_i\right)\left(\sum_{i=1}^{n} y_i\right)}{n \sum_{i=1}^{n} x_i^2 - \left(\sum_{i=1}^{n} x_i\right)^2} = \frac{\sum_{i=1}^{n} (x_i - \overline{x})(y_i - \overline{y})}{\sum_{i=1}^{n} (x_i - \overline{x})^2} = \frac{S_{xy}}{S_{xx}}$$
$$a = \frac{\sum_{i=1}^{n} y_i - b \sum_{i=1}^{n} x_i}{n} = \overline{y} - b\overline{x}$$

*(Mẹo: Cứ tính $b$ trước, rồi lấy $\overline{y} - b\overline{x}$ là ra $a$ ngay lập tức!)*

---

## 13.2. Ước lượng phương sai của sai số ($\sigma^2$)

Đo xem các điểm thực tế bị "rơi vãi" xa đường thẳng hồi quy cỡ nào (mẫu số chia cho $n - 2$ vì ta đã dùng dữ liệu để ước lượng 2 tham số $a$ và $b$):
$$s^2 = \frac{SSE}{n - 2} = \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{n - 2} = \frac{S_{yy} - b S_{xy}}{n - 2}$$

**Bộ 3 ký hiệu tính nhanh (nhớ để áp dụng cho Bài 14):**
* $S_{xx} = \sum_{i=1}^{n} (x_i - \overline{x})^2 = \sum_{i=1}^{n} x_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} x_i\right)^2 = (n - 1)S_x^2$
* $S_{yy} = \sum_{i=1}^{n} (y_i - \overline{y})^2 = \sum_{i=1}^{n} y_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} y_i\right)^2 = (n - 1)S_y^2$
* $S_{xy} = \sum_{i=1}^{n} (x_i - \overline{x})(y_i - \overline{y}) = \sum_{i=1}^{n} x_i y_i - n \overline{x}\overline{y}$

---

# Bài 14: KHOẢNG TIN CẬY CHO HỆ SỐ ĐƯỜNG HỒI QUY & DỰ BÁO

Vì $a, b$ chỉ tính từ một mẫu dữ liệu nên chúng cũng có sai số. Bài cuối cùng này giúp ta "đóng khung" độ tin cậy cho các hệ số $a, b$ và cho giá trị dự báo!

*(Ghi nhớ chung cho cả bài: $t_{\alpha/2}$ tra **Bảng A.4** với bậc tự do **$v = n - 2$** thỏa mãn $P(T > t_{\alpha/2}) = \alpha/2$).*

## 14.1. Khoảng tin cậy cho hai hệ số $\beta$ và $\alpha$

1. **Khoảng tin cậy $(1 - \alpha)100\%$ cho hệ số góc $\beta$:**
   $$b - \frac{t_{\alpha/2} s}{\sqrt{S_{xx}}} < \beta < b + \frac{t_{\alpha/2} s}{\sqrt{S_{xx}}}$$
   *(Ý nghĩa: Nếu khoảng này không chứa số $0$, nghĩa là $X$ thực sự có tác động tuyến tính lên $Y$!)*

2. **Khoảng tin cậy $(1 - \alpha)100\%$ cho hệ số tự do $\alpha$:**
   $$a - \frac{t_{\alpha/2} s \sqrt{\sum_{i=1}^{n} x_i^2}}{\sqrt{n S_{xx}}} < \alpha < a + \frac{t_{\alpha/2} s \sqrt{\sum_{i=1}^{n} x_i^2}}{\sqrt{n S_{xx}}}$$

---

## 14.2. Dự báo giá trị tương lai khi biết $X = x_0$

Thay $x_0$ vào đường hồi quy, ta có con số dự báo điểm: $\hat{y}_0 = a + bx_0$.  
Nhưng đời thực luôn có sai số, nên ta có **2 loại khoảng dự báo** rất hay bị hỏi phân biệt:

1. **Khoảng tin cậy $(1 - \alpha)100\%$ cho giá trị TRUNG BÌNH ($\mu_{Y|x_0}$):**
   *(Ví dụ: Đoán giá **trung bình** của tất cả các căn nhà rộng $x_0 = 80\text{ m}^2$)*
   $$\hat{y}_0 - t_{\alpha/2} s \sqrt{\frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}} < \mu_{Y|x_0} < \hat{y}_0 + t_{\alpha/2} s \sqrt{\frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}}$$

2. **Khoảng dự đoán $(1 - \alpha)100\%$ cho MỘT giá trị CỤ THỂ ($y_0$):**
   *(Ví dụ: Đoán giá của **đúng 1 căn nhà cụ thể** rộng $x_0 = 80\text{ m}^2$ — vì đoán 1 cá nhân bao giờ cũng khó và bấp bênh hơn đoán trung bình cả đám đông, nên trong căn có cộng thêm số **$1$**, làm khoảng này luôn rộng hơn khoảng trên!)*
   $$\hat{y}_0 - t_{\alpha/2} s \sqrt{1 + \frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}} < y_0 < \hat{y}_0 + t_{\alpha/2} s \sqrt{1 + \frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}}$$

---
*Chúc bạn học môn Xác suất Thống kê thật nhẹ nhàng, hiểu bản chất thay vì học vẹt công thức và chốt điểm A ngon ơ!*

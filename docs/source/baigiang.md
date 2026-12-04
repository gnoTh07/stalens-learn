# XÁC SUẤT THỐNG KÊ
**Khoa CNTT - Đại học Thủy Lợi**  
**Bộ môn Toán**

---

## Giới thiệu môn học
* **Xác suất thống kê** là lĩnh vực toán học chuyên nghiên cứu về các quy luật của các đại lượng nhận một giá trị nào đó hoàn toàn ngẫu nhiên.
* Là một công cụ quan trọng cho kĩ sư trong việc đưa ra các kết luận khoa học khi chỉ có trong tay các quan sát thực tế hoặc các kết quả từ phòng thí nghiệm.

### Tài liệu học tập
* **Tài liệu chính:** *Xác suất và thống kê dành cho kỹ sư và các nhà khoa học*, Trường ĐHTL, 2010, tái bản lần thứ nhất có chỉnh sửa bổ sung (Thư viện trường).
* **Tài liệu tham khảo:**
  * Nguyễn Hữu Bảo, *Xác suất thống kê*, Nxb Xây Dựng, 2004.
  * Đặng Hùng Thắng, *Bài tập xác suất*, NXB Giáo dục, tái bản lần 7 (2007).

### Yêu cầu môn học
* Số tiết lí thuyết: 30; Số tiết bài tập: 15.
* $\text{Điểm học phần} = \text{Điểm thi kết thúc học phần} \times 60\% + \text{Điểm quá trình} \times 40\%$
* $\text{Điểm quá trình} = 40\% \text{ điểm bài kiểm tra giữa kỳ (1 bài)} + 30\% \text{ điểm chuyên cần} + 30\% \text{ điểm bài tập}$.
* Nghỉ một buổi bài tập trừ $1.0$ điểm chuyên cần.
* Nghỉ quá $20\%$ số tiết sẽ không được dự thi học phần.

---

# Bài 1: XÁC SUẤT CỦA BIẾN CỐ

## 1.1. Biến cố và các phép toán của biến cố

### 1.1.1. Phép thử
* **Phép thử:** Là một thí nghiệm mà ta không biết trước kết quả xảy ra, nhưng có thể dự đoán được các khả năng có thể xảy ra.
* **Không gian mẫu:** Tập hợp tất cả các khả năng có thể xảy ra của một phép thử.
  * Mỗi khả năng xảy ra được gọi là một *điểm mẫu*.
  * Ký hiệu: $\Omega$.
  * Số phần tử của không gian mẫu là $|\Omega|$.

**Ví dụ:**
* **Ví dụ 1:** Gieo một đồng xu.
  * Phép thử là: Gieo một đồng xu.
  * Không gian mẫu là $\Omega = \{S, N\} \Rightarrow |\Omega| = 2$.
* **Ví dụ 2:** Gieo đồng thời 2 con xúc xắc.
  * Phép thử là: Gieo đồng thời 2 con xúc xắc.
  * Không gian mẫu là $\Omega = \{(x, y) \mid x = 1, 2, \dots, 6; y = 1, 2, \dots, 6\} = \{(1,1); (1,2); \dots; (6,6)\} \Rightarrow |\Omega| = 36$.
* Lấy ngẫu nhiên ra 3 quân bài từ một cỗ bài. Hỏi $|\Omega| = ?$

### 1.1.2. Biến cố
* **Biến cố** là sự kiện trong một phép thử, do đó biến cố là một tập con của không gian mẫu.
* Ký hiệu: $A, B, C; A_1; A_2; \dots$
* Số phần tử của $A$ được ký hiệu $|A|$.

**Chú ý:**
* Có 2 loại biến cố đặc biệt:
  * **Biến cố chắc chắn:** $\Omega$ ($100\%$ xảy ra).
  * **Biến cố không thể:** $\emptyset$ ($0\%$ xảy ra).
* **Các biến cố sơ cấp:** Là các biến cố đơn giản nhất, không thể biểu diễn qua các biến cố khác.
* **Hai biến cố độc lập:** Là hai biến cố mà khả năng xảy ra biến cố này không ảnh hưởng đến khả năng xảy ra của biến cố kia.

### Một số phép toán biến cố
* **Hợp của 2 biến cố:** $A \cup B$ nghĩa là biến cố $A$ xuất hiện hoặc $B$ xuất hiện hoặc cả hai.
* **Giao của 2 biến cố:** $A \cap B$ (hay $AB$) nghĩa là biến cố $A$ xuất hiện và $B$ xuất hiện.
* **Biến cố đối:** $\overline{A}$ là biến cố đối (bù) của biến cố $A$, là biến cố xuất hiện khi biến cố $A$ không xuất hiện.
* **Hai biến cố xung khắc:** $A \cap B = \emptyset$.

**Định lí De Morgan:**
* Đối với hai biến cố:
  $$\overline{A \cup B} = \overline{A} \cap \overline{B}; \quad \overline{A \cap B} = \overline{A} \cup \overline{B}$$
* Đối với $n$ biến cố:
  $$\overline{A_1 \cup A_2 \cup \dots \cup A_n} = \overline{A_1} \cap \overline{A_2} \cap \dots \cap \overline{A_n}$$
  $$\overline{A_1 \cap A_2 \cap \dots \cap A_n} = \overline{A_1} \cup \overline{A_2} \cup \dots \cup \overline{A_n}$$

**Ví dụ 3:** Ba xạ thủ $A, B, C$ bắn mỗi người một viên đạn vào một mục tiêu. Gọi:
* $A$: “xạ thủ $A$ bắn trúng”,
* $B$: “xạ thủ $B$ bắn trúng”,
* $C$: “xạ thủ $C$ bắn trúng”.
a) Hãy mô tả bằng lời các biến cố sau: $ABC$, $\overline{A}\overline{B}\overline{C}$, $A \cup B \cup C$.  
b) Xét các biến cố:
* $D =$ “Có ít nhất hai xạ thủ bắn trúng”
* $E =$ “Có nhiều nhất một xạ thủ bắn trúng”
* $F =$ “Chỉ có một xạ thủ bắn trúng”
* $G =$ “Chỉ có xạ thủ $C$ bắn trúng”.  
Hãy biểu diễn các biến cố này theo các biến cố $A, B, C$.

---

## 1.2. Nhắc lại một số quy tắc đếm

### 1.2.1. Quy tắc nhân
Nếu một công việc được chia ra làm $k$ công đoạn, công đoạn 1 có $n_1$ cách thực hiện, công đoạn 2 có $n_2$ cách thực hiện, ..., công đoạn $k$ có $n_k$ cách thực hiện, thì số cách thực hiện xong công việc là $n_1 n_2 \dots n_k$ cách.

* **Ví dụ:** Có bao nhiêu cách lấy ra lần lượt có hoàn lại 3 quân bài từ một cỗ bài 52 quân?

### 1.2.2. Quy tắc cộng
Nếu một công việc được chia thành $k$ trường hợp, trường hợp 1 có $n_1$ cách thực hiện, trường hợp 2 có $n_2$ cách thực hiện, ..., trường hợp $k$ có $n_k$ cách thực hiện, thì số cách thực hiện xong công việc đó là $n_1 + n_2 + \dots + n_k$ cách.

* **Ví dụ:** Gieo hai con xúc xắc đồng chất. Có bao nhiêu khả năng xảy ra tổng số chấm nhỏ hơn 8?

### 1.2.3. Hoán vị
* **Định nghĩa:** Một hoán vị là một sắp xếp của toàn bộ hoặc một bộ phận của một tập $n$ phần tử phân biệt.
* **Định lí:** Số hoán vị của $n$ phần tử phân biệt là:
  $$P_n = n!$$
  * *Ví dụ:* Có bao nhiêu cách xếp 10 người vào ngồi một dãy 10 ghế? (ĐS: $P_{10} = 10!$).
* Số hoán vị của $n$ phần tử phân biệt được sắp xếp theo một vòng tròn là $(n-1)!$.
  * *Ví dụ:* Có bao nhiêu cách xếp 10 người vào một bàn tròn có 10 ghế?

### Chỉnh hợp - Tổ hợp
* Số hoán vị của $k$ phần tử phân biệt trong $n$ phần tử chính là số cách lấy ra $k$ phần tử phân biệt có sắp thứ tự từ một tập có $n$ phần tử phân biệt (**chỉnh hợp** chập $k$ của $n$ phần tử) là:
  $$A_n^k = \frac{n!}{(n-k)!}$$
* Số cách lấy ra một tập $k$ phần tử phân biệt không có thứ tự từ một tập có $n$ phần tử phân biệt (**tổ hợp** chập $k$ của $n$ phần tử) là:
  $$C_n^k = \frac{n!}{k!(n-k)!}$$
  * *Ví dụ:* Có bao nhiêu cách lấy ngẫu nhiên ra 3 quân bài từ một cỗ bài?

**Chú ý:**
* Để dùng chỉnh hợp, tổ hợp hay hoán vị thì các phần tử phải phân biệt.
* Tổ hợp: các phần tử không có thứ tự.
* Chỉnh hợp: các phần tử có thứ tự sắp.

* **Ví dụ:** Có bao nhiêu cách lấy ra 3 quân bài từ một cỗ bài theo phương thức:
  a) Lấy cùng một lúc.
  b) Lấy lần lượt không hoàn lại.
  c) Lấy lần lượt có hoàn lại.

### 1.2.4. Phân hoạch
* Phân hoạch là một cách sắp xếp $n$ phần tử vào $r$ ngăn mà các phần tử không có thứ tự, các ngăn có các phần tử không trùng lặp.
* Số cách phân hoạch một tập $n$ phần tử thành $r$ ngăn trong đó ngăn 1 có $n_1$ phần tử, ngăn 2 có $n_2$ phần tử, ..., ngăn thứ $r$ có $n_r$ phần tử là:
  $$C_n^{n_1, n_2, \dots, n_r} = \frac{n!}{n_1! n_2! \dots n_r!} \quad (n_1 + n_2 + \dots + n_r = n)$$

* **Ví dụ:** Có bao nhiêu cách phân chia công việc cho một đội cảnh sát giao thông gồm có 10 người. Trong đó yêu cầu là phải có 2 người trực ở cơ quan, 4 người đi tuần, 2 người đi họp và 2 người làm nhiệm vụ liên kết các đội khác.

---

## 1.3. Định nghĩa cổ điển của xác suất
Xác suất của biến cố $A$ là 1 con số đặc trưng cho khả năng xuất hiện của biến cố đó, được kí hiệu $P(A)$. Khi khả năng của các điểm mẫu là như nhau, ta có:
$$P(A) = \frac{|A|}{|\Omega|}$$

**Lưu ý:**
* $0 \le P(A) \le 1$.
* $P(\emptyset) = 0$; $P(\Omega) = 1$.

**Các bước giải bài toán tính xác suất của biến cố bằng định nghĩa:**
1. Xác định phép thử, từ đó suy ra không gian mẫu $\Omega$ và số phần tử của không gian mẫu (tính $|\Omega|$).
2. Xác định chính xác biến cố và đặt tên biến cố.
3. Đếm số trường hợp có lợi cho biến cố đó (tính $|A|$).
4. Tính xác suất theo công thức.

**Một số ví dụ:**
* **Ví dụ 4:** Một đồng xu (đồng chất) được tung 2 lần. Xác suất để ít nhất một mặt ngửa xuất hiện là bao nhiêu?
* **Ví dụ 5:** Rút ngẫu nhiên đồng thời 5 quân bài từ một bộ bài, hãy tìm xác suất để rút được 2 cây Át và 3 cây J.
* **Ví dụ 6:** Trong một túi có 10 quả bóng xanh và 5 quả bóng đỏ, ta lấy ra đồng thời 3 quả bóng. Tính xác suất để:
  * Có đúng 2 quả bóng đỏ.
  * Ít nhất một quả bóng đỏ.
* **Ví dụ 7:** Trong một túi có 6 quả bóng xanh và 5 quả bóng đỏ, 4 bóng vàng, ta lấy ra lần lượt có hoàn lại 3 quả bóng. Tính xác suất để:
  * Có đúng 2 quả bóng đỏ.
  * Có đúng 2 màu trong số 3 quả bóng.
  * Có ít nhất một quả bóng xanh.
* **Ví dụ 7.1:** Hãy giải Ví dụ 7, nhưng lúc này ta lấy ra lần lượt không hoàn lại 3 quả bóng.

### Kiểm tra 5 phút & Bài tập về nhà
* **Kiểm tra 5 phút:** Một hộp bóng có 3 bóng xanh và 5 bóng đỏ. Lấy ra lần lượt không hoàn lại 3 quả bóng. Tìm xác suất để lấy được 2 đỏ 1 xanh.
* **Bài tập về nhà:**
  * Không bắt buộc: $4, 8, 16, 17 \text{ (tr. 27-30)}$
  * Bắt buộc: $10, 11, 16, 18, 27 \text{ (tr. 37-39)}; 9, 10, 11, 12 \text{ (tr. 46)}$

---

# Bài 2: CÁC QUY TẮC XÁC SUẤT

## 2.1. Quy tắc xác suất cộng

**Định lí cộng xác suất:**  
Nếu $A$ và $B$ là hai biến cố tùy ý thì:
$$P(A \cup B) = P(A) + P(B) - P(AB)$$

* **Ví dụ 1:** Xác suất để một sinh viên thi qua môn Toán 4 là $\frac{2}{3}$, xác suất để anh ta thi qua môn Toán 5 là $\frac{4}{9}$ và xác suất để qua cả 2 môn là $\frac{1}{4}$.
  a) Tính xác suất để sinh viên đó thi qua ít nhất một môn.
  b) Tính xác suất để sinh viên đó thi qua đúng một môn trong hai môn đó.

**Các hệ quả:**
* **Hệ quả 1:** Nếu $A$ và $B$ là hai biến cố xung khắc ($AB = \emptyset$) thì:
  $$P(A \cup B) = P(A) + P(B)$$
* **Hệ quả 2 (Mở rộng cho $n$ biến cố xung khắc):** Nếu $A_1, A_2, \dots, A_n$ xung khắc đôi một thì:
  $$P(A_1 \cup A_2 \cup \dots \cup A_n) = P(A_1) + P(A_2) + \dots + P(A_n)$$
* **Hệ quả 3:** Với biến cố $A$ bất kỳ, ta luôn có:
  $$P(A) = 1 - P(\overline{A})$$
* **Hệ quả 4:** Với $A, B$ là hai biến cố bất kỳ thì:
  $$P(A\overline{B}) = P(A) - P(AB)$$

**Định lí 2 (Mở rộng cho trường hợp 3 biến cố):**  
Cho $A, B, C$ là ba biến cố bất kỳ, khi đó:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC)$$

* **Ví dụ 2:** Một lớp học có 100 sinh viên, trong đó có 54 sinh viên học toán, 69 sinh viên học lịch sử và 35 sinh viên học cả toán và lịch sử. Chọn ngẫu nhiên một sinh viên. Tìm xác suất để:
  (a) sinh viên đó học cả toán và lịch sử;
  (b) sinh viên đó không học môn nào cả;
  (c) sinh viên đó học lịch sử nhưng không học toán.

---

## 2.2. Xác suất có điều kiện

* **Ví dụ 1:** Gieo 1 con xúc xắc, gọi $A$: "xuất hiện mặt lẻ", $B$: "xuất hiện mặt 3 chấm". Nếu biết rằng biến cố $A$ đã xảy ra, hãy tìm xác suất để biến cố $B$ xảy ra.

**Định nghĩa:**  
Xác suất của biến cố $B$ xảy ra khi biết biến cố $A$ nào đó đã xảy ra được gọi là xác suất có điều kiện và được ký hiệu là $P(B|A)$ (đọc là “xác suất để $B$ xảy ra với điều kiện $A$ đã xảy ra”).

**Công thức:**
$$P(B|A) = \frac{P(AB)}{P(A)}, \quad P(A) > 0$$

* **Ví dụ 2:** Xác suất để một chuyến bay khởi hành đúng giờ là $0,9$, xác suất để một chuyến bay đến đúng giờ là $0,85$; xác suất để một chuyến bay khởi hành và đến đều đúng giờ là $0,8$. Tính xác suất để một chiếc máy bay:
  a) đến đúng giờ biết rằng nó đã khởi hành đúng giờ;
  b) khởi hành không đúng giờ biết rằng nó đã đến đúng giờ;
  c) đến không đúng giờ biết rằng nó khởi hành cũng không đúng giờ.

---

## 2.3. Quy tắc xác suất nhân

* **Quy tắc:** Với 2 biến cố $A, B$ bất kỳ, ta có:
  $$P(AB) = P(A)P(B|A) = P(B)P(A|B)$$

* **Ví dụ 1:** Một hộp chứa 20 sản phẩm, trong đó có 5 sản phẩm bị hỏng. Nếu lấy ngẫu nhiên lần lượt 2 sản phẩm theo phương thức không hoàn lại, thì xác suất để cả hai sản phẩm đều bị hỏng là bao nhiêu?

### Biến cố độc lập
Cho $A$ và $B$ là hai biến cố của một phép thử. Khi đó $A$ và $B$ độc lập khi và chỉ khi:
$$P(AB) = P(A)P(B)$$
* **Chú ý:** Nếu $A$ và $B$ độc lập thì $A$ và $\overline{B}$; $\overline{A}$ và $B$; $\overline{A}$ và $\overline{B}$ cũng độc lập.

* **Ví dụ 2:** Có hai túi bóng. Túi thứ nhất đựng 3 quả trắng, 7 quả xanh. Túi thứ hai đựng 10 quả trắng và 15 quả xanh. Từ mỗi túi ta chọn ngẫu nhiên một quả. Tính xác suất để hai quả cầu lấy ra là cùng màu.

### Quy tắc nhân tổng quát
Giả sử $A_1, A_2, \dots, A_n$ là $n$ biến cố bất kì thì:
$$P(A_1 A_2 \dots A_n) = P(A_1) P(A_2|A_1) \dots P(A_n|A_1 A_2 \dots A_{n-1})$$
Còn nếu $A_1, A_2, \dots, A_n$ độc lập thì:
$$P(A_1 A_2 \dots A_n) = P(A_1) P(A_2) \dots P(A_n)$$

* **Ví dụ 3:** Một chùm có 6 chiếc chìa khóa, trong đó chỉ có 1 chiếc mở được cửa. Một người thử lần lượt cả 6 chiếc chìa khóa để mở cửa. Tính xác suất để cửa được mở ở lần thử thứ 3.
* **Ví dụ 4:** Ba xạ thủ mỗi người bắn một viên đạn vào bia, xác suất trúng đích của mỗi người lần lượt là $0,7; 0,6; 0,8$. Tính xác suất để:
  a) Có đúng một người bắn trúng đích.
  b) Có ít nhất hai người bắn trúng đích.

---

## 2.4. Công thức xác suất đầy đủ và Quy tắc Bayes

**Định nghĩa 1 (Hệ biến cố đầy đủ):**  
Giả sử trong không gian mẫu $\Omega$ có $n$ biến cố $\{B_1; B_2; \dots; B_n\}$ thỏa mãn:
* Đôi một xung khắc, nghĩa là: $B_i \cap B_j = \emptyset \quad \forall i \ne j$.
* $B_1 \cup B_2 \cup \dots \cup B_n = \Omega$.  
Thì $\{B_1; B_2; \dots; B_n\}$ được gọi là một *hệ biến cố đầy đủ*.

**Định lí 1 (Công thức xác suất đầy đủ):**  
Nếu các biến cố $B_1, B_2, \dots, B_n$ là một hệ biến cố đầy đủ, trong đó $P(B_i) \ne 0$ với mọi $i = 1, 2, \dots, n$, thì với biến cố $A$ bất kì của $\Omega$ ta có:
$$P(A) = \sum_{i=1}^{n} P(B_i A) = \sum_{i=1}^{n} P(B_i) P(A|B_i)$$

* **Ví dụ 1:** Trong một nhà máy, ba máy $B_1, B_2$, và $B_3$ sản xuất $30\%, 45\%$, và $25\%$ tổng sản phẩm. Trong đó, tỷ lệ phế phẩm của 3 máy tương ứng là $2\%, 3\%$ và $2\%$. Chọn ngẫu nhiên 1 sản phẩm. Tính xác suất để nó là phế phẩm.

**Định lí 2 (Quy tắc Bayes):**  
Nếu các biến cố $B_1, B_2, \dots, B_n$ là một hệ biến cố đầy đủ, trong đó $P(B_i) \ne 0$ với mọi $i = 1, 2, \dots, n$, thì với biến cố $A$ bất kì đã xảy ra, ta có:
$$P(B_i|A) = \frac{P(A|B_i)P(B_i)}{P(A)} = \frac{P(B_i)P(A|B_i)}{\sum_{j=1}^{n} P(B_j)P(A|B_j)}$$

* **Ví dụ 2:** Quay lại ví dụ trên, nếu chọn ngẫu nhiên một sản phẩm và thấy nó là phế phẩm, tính xác suất để sản phẩm đó là do máy $B_3$ sản xuất.
* **Ví dụ bổ sung:** Một đội có ba nhóm xạ thủ. Nhóm 1 có 30 xạ thủ, nhóm 2 có 25 xạ thủ, nhóm 3 có 15 xạ thủ. Xác suất bắn trúng đích của mỗi xạ thủ trong nhóm 1 là $0,8$; của nhóm 2 là $0,9$; của nhóm 3 là $0,95$. Lấy ra một xạ thủ bất kỳ trong đội đó và cho bắn một viên đạn thì thấy không trúng đích. Tìm xác suất để xạ thủ đó thuộc nhóm 3.
* **Ví dụ 3:** Để buộc mọi người phải lái xe đúng tốc độ quy định, cảnh sát đặt hệ thống ra đa bắn tốc độ ở 4 vị trí khác nhau trong thành phố $A, B, C, D$ với thời gian hoạt động của mỗi hệ thống ra đa ở mỗi vị trí tương ứng là $40\%, 30\%, 20\%$ và $30\%$. Một người lái xe quá tốc độ quy định phải đi qua một trong các vị trí này với xác suất tương ứng là $0,2; 0,1; 0,5;$ và $0,2$. Tìm xác suất anh ta phải nhận biên lai phạt?

### Bài tập về nhà
* $5, 6, 15 \text{ (tr. 45-46)}$
* $3, 5, 10, 13, 20 \text{ (tr. 53-56)}$
* $2, 7, 8 \text{ (tr. 60-61)}$
* $1, 7, 8, 9, 10, 11, 12 \text{ (tr. 62-63)}$

---

# Bài 3: BIẾN NGẪU NHIÊN MỘT CHIỀU

## 3.1. Khái niệm biến ngẫu nhiên một chiều
* **Định nghĩa:** Biến ngẫu nhiên là một hàm số đặt tương ứng mỗi phần tử trong không gian mẫu $\Omega$ với một số thực.
* **Ví dụ 1:** Gieo 1 con xúc xắc, gọi $X$ là số chấm xuất hiện. Khi đó, $X$ là một biến ngẫu nhiên, và $X = \{1, 2, 3, 4, 5, 6\}$.
* **Kí hiệu:** $X, Y, Z, \dots$, giá trị $x, y, z, \dots$ tương ứng.
* Tập tất cả các giá trị của $X$ được gọi là *tập giá trị* của $X$.
* $(X = x)$: Biến cố $X$ nhận giá trị $x$; $(a \le X \le b)$: Biến cố $X$ nhận giá trị từ $a$ đến $b$.
* **Phân loại:**
  * Nếu tập giá trị của $X$ là tập đếm được, thì $X$ là **biến ngẫu nhiên rời rạc**.
  * Nếu tập giá trị của $X$ là tập không đếm được (khoảng $(a; b)$), thì ta gọi $X$ là **biến ngẫu nhiên liên tục**.

---

## 3.2. Phân phối xác suất của Biến ngẫu nhiên (BNN)

### 3.2.1. Biến ngẫu nhiên rời rạc
**Định nghĩa:** Hàm số $f(x)$ là hàm xác suất hay phân phối xác suất của biến ngẫu nhiên rời rạc $X$ nếu:
1. $f(x) \ge 0$ với mọi $x$
2. $\sum_{x \in X} f(x) = 1$
3. $P(X = x) = f(x)$

**Chú ý:**
* Nếu $X$ là BNN rời rạc với hàm xác suất $f(x)$ thì:
  $$P(a \le X \le b) = \sum_{a \le x \le b} P(X = x) = \sum_{a \le x \le b} f(x)$$
* $f(x)$ của BNN rời rạc $X$ thường được cho bởi bảng phân bố xác suất:

| $X$ | $x_1$ | $x_2$ | $\dots$ | $x_n$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $f(x_1)$ | $f(x_2)$ | $\dots$ | $f(x_n)$ |

* **Ví dụ 1:** Một kiện hàng gồm 8 chiếc máy vi tính giống nhau trong đó có 3 chiếc bị lỗi. Một trường học mua ngẫu nhiên 3 chiếc.
  a) Tìm phân phối xác suất của số chiếc bị lỗi.
  b) Tìm xác suất để trường học đó mua được ít nhất một chiếc máy bị lỗi.

**Định nghĩa (Hàm phân phối tích lũy):**  
Hàm phân phối tích lũy $F(x)$ của biến ngẫu nhiên rời rạc $X$ với phân phối xác suất $f(x)$ là:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t), \quad \text{với } -\infty < x < \infty$$

**Chú ý:** Nếu $X$ là BNN rời rạc có hàm tích lũy $F(x)$ thì:
* $P(X < a) = F(a - 0)$ với $F(a - 0)$ là giới hạn trái của $F(x)$ tại $a$.
* $f(a) = P(X = a) = F(a) - F(a - 0)$.

* **Ví dụ 2:** Tìm hàm phân phối tích lũy của biến ngẫu nhiên $X$ trong Ví dụ 1.
* **Ví dụ 3:** Dựa vào hàm phân phối tích lũy ở Ví dụ 2, hãy tính:
  a) $P(X \le 2)$; \quad b) $P(X = 2)$; \quad c) $P(1 \le X < 3)$.

### 3.2.2. Biến ngẫu nhiên liên tục
**Định nghĩa:** $f(x)$ là hàm mật độ xác suất của BNN liên tục $X$, nếu:
1. $f(x) \ge 0, \quad \forall x \in \mathbb{R}$
2. $\int_{-\infty}^{+\infty} f(x) \, dx = 1$
3. $P(a < X < b) = \int_{a}^{b} f(x) \, dx$

**Chú ý:** Nếu $X$ là BNN liên tục thì $P(X = x) = 0$. Do đó:
$$P(a \le X \le b) = P(a \le X < b) = P(a < X \le b) = P(a < X < b) = \int_{a}^{b} f(x) \, dx$$

* **Ví dụ 1:** Cho biến ngẫu nhiên $X$ có hàm mật độ:
  $$f(x) = \begin{cases} k(2-x)^2, & 0 < x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  a) Tìm $k$. \quad b) Tính $P(1 < X < 2)$.
* **Ví dụ 2:** Thời gian (đơn vị đo: 100 giờ) mà một gia đình cho chạy một chiếc máy hút bụi trong một năm là biến ngẫu nhiên liên tục $X$ có hàm mật độ như sau:
  $$f(x) = \begin{cases} x, & 0 < x < 1 \\ 2 - x, & 1 \le x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  Tìm xác suất để thời gian chạy máy hút bụi trong một năm:
  a) ít hơn 120 giờ. \quad b) từ 50 đến 100 giờ.

**Định nghĩa (Hàm phân phối tích lũy):**  
Hàm phân phối tích lũy $F(x)$ của biến ngẫu nhiên liên tục $X$ với hàm mật độ $f(x)$ là:
$$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t) \, dt, \quad -\infty < x < \infty$$

**Chú ý:**
* $f(x) = F'(x)$.
* $P(a < X < b) = P(a \le X \le b) = P(a \le X < b) = P(a < X \le b) = F(b) - F(a)$.

* **Ví dụ 3:** Cho biến ngẫu nhiên $X$ có hàm mật độ là:
  $$f(x) = \begin{cases} \frac{x^2}{3}, & -1 < x < 2 \\ 0, & x \notin (-1; 2) \end{cases}$$
  Tìm hàm phân phối tích lũy của $X$.
* **Ví dụ 4:** Cho biến ngẫu nhiên $X$ có hàm tích lũy:
  $$F(x) = \begin{cases} 0, & x \le 0 \\ 1 - e^{-8x}, & x > 0 \end{cases}$$
  a) Tìm hàm mật độ của $X$. \quad b) Tính $P\left(X < \frac{1}{2}\right)$.

### Bài tập về nhà
$2, 7, 8 \text{ (tr. 60-61)}; 1, 7 \text{ (tr. 62)}; 5, 7, 8, 9, 11, 12, 13, 14, 20, 21, 22, 25, 26 \text{ (tr. 75-78)}; 2, 9 \text{ (tr. 99-100)}$.

---

# Bài 4: BIẾN NGẪU NHIÊN HAI CHIỀU

## 4.1. Biến ngẫu nhiên hai chiều
* Cho 2 biến ngẫu nhiên một chiều $X, Y$. Cặp $(X, Y)$ được gọi là một *biến ngẫu nhiên hai chiều*.
* Biến ngẫu nhiên $(X, Y)$ nhận giá trị $(x, y)$, tức là $X$ nhận giá trị là $x$ đồng thời $Y$ nhận giá trị $y$.
* Nếu $X$ và $Y$ đều rời rạc thì $(X, Y)$ được gọi là biến ngẫu nhiên hai chiều rời rạc; nếu $X$ và $Y$ đều liên tục thì $(X, Y)$ được gọi là biến ngẫu nhiên hai chiều liên tục.
* $(X = x, Y = y)$: là biến cố đồng thời $X$ nhận giá trị $x$, $Y$ nhận giá trị $y$.

---

## 4.2. Phân phối xác suất đồng thời của BNN hai chiều

### 4.2.1. Biến ngẫu nhiên 2 chiều rời rạc

#### a) Định nghĩa
Hàm xác suất đồng thời của BNN hai chiều rời rạc $(X, Y)$ là $f(x, y)$ thỏa mãn:
1. $f(x, y) \ge 0, \quad \forall (x, y) \in (X, Y)$
2. $\sum_{x} \sum_{y} f(x, y) = 1$
3. $P(X = x, Y = y) = f(x, y)$

Với miền $A$ tùy ý trong mặt phẳng $Oxy$, ta có:
$$P((X, Y) \in A) = \sum_{(x, y) \in A} f(x, y)$$
Hàm $f(x, y)$ thường được cho bởi bảng, và gọi là *bảng phân bố xác suất đồng thời*.

* **Ví dụ 1:** Chọn ngẫu nhiên hai chiếc ruột bút bi từ một hộp gồm 3 ruột bút xanh lơ, 2 ruột bút đỏ, 3 ruột bút xanh lá cây. Gọi $X$ là số ruột bút xanh lơ, $Y$ là số ruột bút đỏ được chọn. Tìm:
  a) Phân phối xác suất đồng thời $f(x, y)$.
  b) $P(X + Y \le 1)$.

#### b) Phân phối biên duyên
Phân phối xác suất của từng biến ngẫu nhiên $X$ và $Y$ thu được từ phân phối xác suất đồng thời $f(x, y)$ của $(X, Y)$ gọi là *phân phối biên duyên*:
* **Phân phối biên duyên của $X$:** $g(x) = \sum_{y} f(x, y)$
* **Phân phối biên duyên của $Y$:** $h(y) = \sum_{x} f(x, y)$
* **Ví dụ 2:** Tìm hàm phân phối biên duyên của $X$ và $Y$ trong Ví dụ 1.

#### c) Phân phối có điều kiện
* Phân phối có điều kiện của biến ngẫu nhiên $Y$ với điều kiện $X = x$ là:
  $$f(y|x) = \frac{f(x, y)}{g(x)}, \quad g(x) > 0$$
* Phân phối có điều kiện của biến ngẫu nhiên $X$ với điều kiện $Y = y$ là:
  $$f(x|y) = \frac{f(x, y)}{h(y)}, \quad h(y) > 0$$
* **Ví dụ 3:** Tiếp theo Ví dụ 2, tìm phân phối có điều kiện của $X$ với điều kiện $Y = 1$ và từ đó xác định $P(X = 0 | Y = 1)$.

#### d) Độc lập thống kê
Các biến ngẫu nhiên $X$ và $Y$ được gọi là **độc lập thống kê** $\Leftrightarrow f(x, y) = g(x)h(y), \quad \forall (x, y) \in (X, Y)$.

* **Ví dụ 4:** Cho $X$ và $Y$ là hai BNN độc lập có hàm xác suất lần lượt là:

| $X$ | $2$ | $3$ | $5$ | $6$ |
| :--- | :---: | :---: | :---: | :---: |
| $P(X=x)$ | $0.2$ | $0.3$ | $0.1$ | $0.4$ |

| $Y$ | $-1$ | $2$ |
| :--- | :---: | :---: |
| $P(Y=y)$ | $0.6$ | $0.4$ |

Hãy tìm hàm phân phối xác suất đồng thời của $(X, Y)$ và kiểm tra tính độc lập của $X$ và $Y$.

### 4.2.2. Biến ngẫu nhiên 2 chiều liên tục

#### a) Định nghĩa
Hàm $f(x, y)$ được gọi là hàm mật độ đồng thời của BNN liên tục $(X, Y)$ nếu:
1. $f(x, y) \ge 0, \quad \forall (x, y) \in (X, Y)$
2. $\int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} f(x, y) \, dx \, dy = 1$
3. $P((X, Y) \in A) = \iint_{A} f(x, y) \, dx \, dy$, với $A$ là miền trong $(Oxy)$.

* **Ví dụ 1:** Giả sử BNN hai chiều $(X, Y)$ có hàm mật độ xác suất là:
  $$f(x, y) = \begin{cases} k(2x + 3y), & 0 < x < 1; \, 0 < y < 1 \\ 0, & x \notin (0,1) \times (0,1) \end{cases}$$
  a) Tìm $k$?
  b) Tìm $P((X, Y) \in A)$, với $A = \left\{(x, y) \mid 0 < x < \frac{1}{2}, \, \frac{1}{4} < y < \frac{1}{2}\right\}$.

#### b) Phân phối biên duyên
* **Hàm mật độ biên duyên của $X$:** $g(x) = \int_{-\infty}^{+\infty} f(x, y) \, dy$
* **Hàm mật độ biên duyên của $Y$:** $h(y) = \int_{-\infty}^{+\infty} f(x, y) \, dx$
* *Nhận xét:* Các phân phối biên duyên $g(x)$ và $h(y)$ thực sự là phân phối xác suất của các BNN $X$ và $Y$ tương ứng.
* **Ví dụ 2:** Tìm các hàm mật độ biên duyên của $X$, của $Y$ khi hàm mật độ đồng thời cho trong Ví dụ 1.

#### c) Phân phối có điều kiện
* $f(y|x) = \frac{f(x, y)}{g(x)}, \quad g(x) > 0$
* $f(x|y) = \frac{f(x, y)}{h(y)}, \quad h(y) > 0$
* **Ví dụ 3:** Cho biến ngẫu nhiên hai chiều $(X, Y)$ có:
  $$f(x, y) = \begin{cases} 10xy^2, & 0 < x < y < 1 \\ 0, & (x, y) \notin (0,1) \times (0,1) \end{cases}$$
  a) Tìm hàm mật độ biên duyên $g(x)$, $h(y)$ và hàm mật độ có điều kiện $f(y|x)$.
  b) Tính $P\left(Y > \frac{1}{2} \mid X = 0,25\right)$.

#### d) Độc lập thống kê
Các biến ngẫu nhiên $X$ và $Y$ được gọi là độc lập thống kê $\Leftrightarrow f(x, y) = g(x)h(y)$ với $\forall (x, y) \in (X, Y)$.
* **Ví dụ 4:** Xét xem các biến ngẫu nhiên $X$ và $Y$ trong Ví dụ 1 có độc lập không?
* **Ví dụ 5:** Cho biến ngẫu nhiên 2 chiều có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} k \cdot x^2(1+y), & 0 < x < 1, \, 0 < y < 2 \\ 0, & (x, y) \notin (0,1) \times (0,2) \end{cases}$$
  a) Tìm $k$.
  b) Tìm các phân phối biên duyên. $X$ và $Y$ có độc lập không?
  c) Tính $P(X > 1/2)$.

### Bài tập về nhà
$3, 4, 5, 7, 11, 13, 19, 22 \text{ (tr. 94-98)}$.

---

# Bài 5: ĐẶC TRƯNG CỦA BIẾN NGẪU NHIÊN MỘT CHIỀU

## 5.1. Kỳ vọng

### 5.1.1. Kỳ vọng của biến ngẫu nhiên $X$
**Định nghĩa:** Kỳ vọng của biến ngẫu nhiên $X$ là giá trị trung bình của BNN đó, tính theo độ tập trung xác suất, ký hiệu là $E(X)$ hoặc $\mu$.

**Cách tính kỳ vọng:**
* Nếu $X$ là biến ngẫu nhiên rời rạc:
  $$\mu = E(X) = \sum_{x \in X} x f(x) = x_1 f(x_1) + x_2 f(x_2) + \dots + x_n f(x_n) + \dots$$
* Nếu $X$ là biến ngẫu nhiên liên tục:
  $$\mu = E(X) = \int_{-\infty}^{+\infty} x f(x) \, dx$$

**Ví dụ:**
* **Ví dụ 1:** Tìm kỳ vọng của biến ngẫu nhiên rời rạc $X$ có phân phối xác suất:

| $X$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $\frac{1}{35}$ | $\frac{12}{35}$ | $\frac{18}{35}$ | $\frac{4}{35}$ |

* **Ví dụ 2:** Tuổi thọ tính theo giờ của một thiết bị điện tử là một biến ngẫu nhiên $X$ có hàm mật độ xác suất là:
  $$f(x) = \begin{cases} \frac{20000}{x^3}, & x > 100 \\ 0, & x \le 100 \end{cases}$$
  Hãy tính tuổi thọ trung bình của thiết bị điện tử loại này.
* **Ví dụ 3:** Thời gian (đơn vị đo: 100 giờ) mà một gia đình cho chạy một chiếc máy hút bụi trong một năm là biến ngẫu nhiên liên tục $X$ có hàm mật độ như sau:
  $$f(x) = \begin{cases} x, & 0 < x < 1 \\ 2 - x, & 1 \le x < 2 \\ 0, & x \notin (0,2) \end{cases}$$
  Hỏi rằng trung bình một năm, một gia đình chạy máy hút bụi bao nhiêu giờ?
* **Ví dụ 4:** Một người nghiện chơi đề. Mỗi ngày người này chỉ thích đánh duy nhất một con 86. Mỗi lần đánh với số tiền $10000$ (đồng). Hỏi rằng anh ta hy vọng mỗi ngày kiếm được bao nhiêu?
* **Ví dụ 5:** Một hộp có 3 bóng xanh và 5 bóng đỏ. Lấy lần lượt không hoàn lại ra 3 quả. Tìm phân phối xác suất cho số bóng xanh lấy được. Hỏi rằng trung bình lấy được bao nhiêu quả xanh?

### 5.1.2. Kỳ vọng của hàm của biến ngẫu nhiên
Cho $X$ là biến ngẫu nhiên với hàm phân phối xác suất là $f(x)$. Giá trị trung bình hay kỳ vọng của biến ngẫu nhiên $g(X)$ là:
* $\mu_{g(X)} = E[g(X)] = \sum g(x) f(x)$ nếu $X$ là biến ngẫu nhiên rời rạc.
* $\mu_{g(X)} = E[g(X)] = \int_{-\infty}^{+\infty} g(x) f(x) \, dx$ nếu $X$ là biến ngẫu nhiên liên tục.

**Tính chất của kỳ vọng:**
* $E[g(X) \pm h(X)] = E[g(X)] \pm E[h(X)]$
* Nếu $a$ và $b$ là hai hằng số, thì $E(aX + b) = aE(X) + b$.

* **Ví dụ 1:** Cho biến ngẫu nhiên rời rạc có phân phối xác suất:

| $X$ | $-1$ | $2$ | $3$ | $5$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $0.2$ | $0.3$ | $0.4$ | $0.1$ |

Hãy tìm kỳ vọng của biến ngẫu nhiên $Y = 3X^2 + 1$.
* **Ví dụ 2:** Cho $X$ là biến ngẫu nhiên có hàm mật độ là:
  $$f(x) = \begin{cases} k \cdot x^2, & x \in (-1; 2) \\ 0, & x \notin (-1; 2) \end{cases}$$
  Hãy tìm kỳ vọng của $g(X) = 4X + 3$.

---

## 5.2. Phương sai

### 5.2.1. Phương sai của biến ngẫu nhiên $X$
**Định nghĩa:** Cho $X$ là biến ngẫu nhiên với phân phối xác suất $f(x)$ và kỳ vọng $\mu$. Phương sai của $X$ (kí hiệu $D(X)$ hoặc $\sigma_X^2$) là:
* $D(X) = E[(X - \mu)^2] = \sum_{x} (x - \mu)^2 f(x)$ nếu $X$ rời rạc.
* $D(X) = E[(X - \mu)^2] = \int_{-\infty}^{+\infty} (x - \mu)^2 f(x) \, dx$ nếu $X$ liên tục.

**Công thức tính phương sai thường dùng:**
$$D(X) = \sigma_X^2 = E(X^2) - [E(X)]^2$$
**Độ lệch chuẩn của biến ngẫu nhiên $X$:** $\sigma = \sqrt{\sigma^2} = \sqrt{D(X)}$.

* **Ví dụ 1:** Cho BNN $X$ có hàm xác suất $f(x)$ cho bởi:

| $X$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :---: | :---: | :---: | :---: |
| $f(x)$ | $0.2$ | $0.4$ | $0.3$ | $0.1$ |

Tính phương sai của biến ngẫu nhiên $X$.
* **Ví dụ 2:** Nhu cầu hàng tuần đối với Pepsi, theo đơn vị 1000 lít, tại một chuỗi các cửa hàng ở một địa phương nào đó, là một biến ngẫu nhiên liên tục $X$ với hàm mật độ xác suất như sau:
  $$f(x) = \begin{cases} 2(x - 1), & x \in (1; 2) \\ 0, & x \notin (1; 2) \end{cases}$$
  Hãy tìm phương sai và độ lệch chuẩn của $X$.

### 5.2.2. Phương sai của hàm của biến ngẫu nhiên
Phương sai của biến ngẫu nhiên $g(X)$ là:
$$D[g(X)] = \sigma_{g(X)}^2 = E[g(X)^2] - E^2[g(X)]$$
**Tính chất:**
$$D(aX + b) = a^2 D(X) \quad \text{với mọi hằng số } a, b$$

* **Ví dụ 1:** Cho $X$ là biến ngẫu nhiên có hàm mật độ là:
  $$f(x) = \begin{cases} \frac{x^2}{3}, & x \in (-1; 2) \\ 0, & x \notin (-1; 2) \end{cases}$$
  Hãy tính phương sai của biến ngẫu nhiên $g(X) = 4X + 3$.
* **Ví dụ 2:** Cho biến ngẫu nhiên $X$ có hàm phân phối tích lũy:
  $$F(x) = \begin{cases} 0, & x \le 0 \\ 1 - e^{-2x}, & x > 0 \end{cases}$$
  Tính kỳ vọng và phương sai của biến ngẫu nhiên $g(X) = e^{\frac{2X}{3}}$.

---

# Bài 6: ĐẶC TRƯNG CỦA BIẾN NGẪU NHIÊN HAI CHIỀU

## 6.1. Kỳ vọng của hàm 2 biến ngẫu nhiên
**Định nghĩa:** Cho $(X, Y)$ là BNN với PPXS đồng thời là $f(x, y)$. Kỳ vọng của biến ngẫu nhiên $g(X, Y)$ là:
* $\mu_{g(X, Y)} = E[g(X, Y)] = \sum_{x} \sum_{y} g(x, y) f(x, y)$ nếu $(X, Y)$ rời rạc.
* $\mu_{g(X, Y)} = E[g(X, Y)] = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} g(x, y) f(x, y) \, dx \, dy$ nếu $(X, Y)$ liên tục.

**Tính chất:**
* $E[g(X, Y) \pm h(X, Y)] = E[g(X, Y)] \pm E[h(X, Y)]$
* $E(aX + bY) = aE(X) + bE(Y)$ với $a, b \in \mathbb{R}$
* Nếu $X$ và $Y$ độc lập thì: $E(XY) = E(X) \cdot E(Y)$ (Nếu $X$ và $Y$ không độc lập thì khẳng định trên không đúng).

* **Ví dụ 1:** Cho $X$ và $Y$ là các biến ngẫu nhiên với phân phối xác suất như sau:

| $X \backslash Y$ | $0$ | $1$ | $2$ |
| :---: | :---: | :---: | :---: |
| **$0$** | $0,1$ | $0,2$ | $0,2$ |
| **$1$** | $0,05$ | $0,1$ | $0,1$ |
| **$2$** | $0,05$ | $0,2$ | $0$ |

Tính kỳ vọng của biến ngẫu nhiên $g(X, Y) = XY$.
* **Ví dụ 2:** Hãy tính $E\left(\frac{Y}{X}\right)$ biết rằng hàm mật độ đồng thời là:
  $$f(x, y) = \begin{cases} \frac{x(1 + 3y^2)}{4}, & (x; y) \in (0; 2) \times (0; 1) \\ 0, & (x; y) \notin (0; 2) \times (0; 1) \end{cases}$$

---

## 6.2. Covariance (Hiệp phương sai)
Cho BNN $(X, Y)$ với PPXS $f(x, y)$. Covariance của $X$ và $Y$ là:
$$\sigma_{XY} = E[(X - \mu_X)(Y - \mu_Y)]$$
**Công thức Covariance thường dùng:**
$$\sigma_{XY} = E(XY) - \mu_X \mu_Y$$
với $\mu_X$ tính theo biên duyên $g(x)$ của $X$; $\mu_Y$ tính theo biên duyên $h(y)$ của $Y$.

**Ý nghĩa của Covariance:**
* Covariance của hai biến ngẫu nhiên cho ta biết mối quan hệ của chúng, và dấu của Covariance cho ta biết mối quan hệ của chúng là thuận hay là nghịch.
* Nếu $X$ và $Y$ độc lập thì $\sigma_{XY} = 0$, ngược lại không đúng (nếu $\sigma_{XY} = 0$ thì chưa chắc $X$ và $Y$ độc lập).

* **Ví dụ 1:** Tìm Covariance của $X$ và $Y$ cho bởi bảng phân phối ở mục 6.1.
* **Ví dụ 2:** Tỉ lệ $X$ các nam vận động viên và tỉ lệ $Y$ các nữ vận động viên điền kinh hoàn thành bài thi trong cuộc thi marathon được mô tả bằng hàm mật độ đồng thời sau:
  $$f(x, y) = \begin{cases} 8xy, & (x, y) \in [0; 1] \times [0; x] \\ 0, & (x, y) \notin [0; 1] \times [0; x] \end{cases}$$
  Hãy tìm Covariance của $X$ và $Y$.

---

## 6.3. Hệ số tương quan
**Định nghĩa:** Cho $X$ và $Y$ là các biến ngẫu nhiên. Hệ số tương quan của $X$ và $Y$ là:
$$\rho_{XY} = \frac{\sigma_{XY}}{\sigma_X \sigma_Y}$$
**Chú ý:** $\sigma_X = \sqrt{\sigma_X^2} = \sqrt{E(X^2) - \mu_X^2}; \quad \sigma_Y = \sqrt{\sigma_Y^2} = \sqrt{E(Y^2) - \mu_Y^2}$.

**Ý nghĩa:**
* Hệ số tương quan là đại lượng không phụ thuộc vào đơn vị đo, cho biết mức độ tương quan tuyến tính giữa hai biến.
* $-1 \le \rho_{XY} \le 1$.
* Nếu $\rho_{XY} = 0$, ta nói $X$ và $Y$ không tương quan với nhau.
* Nếu $\rho_{XY} = \pm 1$ thì $X, Y$ phụ thuộc tuyến tính với nhau, nghĩa là $X = a + bY$.

**Ví dụ:**
* **Ví dụ 1:** Tìm hệ số tương quan của $X$ và $Y$ cho bởi bảng phân phối ở mục 6.1.
* **Ví dụ 2:** Cho biến ngẫu nhiên hai chiều có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} x + y, & (x, y) \in [0; 1] \times [0; 1] \\ 0, & (x, y) \notin [0; 1] \times [0; 1] \end{cases}$$
  Hãy tìm Covariance và hệ số tương quan của $X$ và $Y$.
* **Ví dụ 3:** Cho biến ngẫu nhiên hai chiều có hàm mật độ đồng thời:
  $$f(x, y) = \begin{cases} e^{-(x+y)}, & x > 0, y > 0 \\ 0, & x, y \text{ khác} \end{cases}$$
  Hãy tìm hệ số tương quan của $X$ và $Y$.
* **Ví dụ 4:** Hai xạ thủ $A$ và $B$ cùng bắn vào một mục tiêu, xác suất trúng đích của hai người lần lượt là $0,8$ và $0,6$. Xạ thủ $A$ bắn 2 viên, xạ thủ $B$ bắn 1 viên. Gọi $X, Y$ là số viên đạn trúng đích của $A$ và $B$.
  a) Tìm phân phối xác suất đồng thời của $X, Y$.
  b) Tính Covariance và hệ số tương quan của $X$ và $Y$.

### Bài tập về nhà
$13, 15 \text{ (tr. 118)}; 8 \text{ (tr. 128)}; 21 \text{ (tr. 129)}; 2 \text{ (tr. 130)}$.

---

# Bài 7: MỘT SỐ PHÂN PHỐI XÁC SUẤT MỘT CHIỀU THƯỜNG GẶP

## 7.1. Phân phối nhị thức
* **Định nghĩa phép thử Bernoulli:** Một thí nghiệm thực hiện mà chỉ có hai khả năng xảy ra, gọi là khả năng thành công và khả năng thất bại.
* **Quá trình Bernoulli:** Là việc thực hiện $n$ phép thử Bernoulli cùng loại, lặp đi lặp lại và độc lập. Xác suất thành công trong mỗi phép thử đều bằng nhau và bằng $p$. Xác suất thất bại là $q = 1 - p$.

**Định nghĩa phân phối nhị thức:**  
Gọi $X$ là số lần thành công trong $n$ phép thử độc lập, thì $X$ là biến ngẫu nhiên có phân phối Nhị thức, ký hiệu $X \sim b(x; n, p)$, và $X$ có hàm xác suất là:
$$b(x; n, p) = C_n^x p^x q^{n-x}, \quad x = 0, 1, 2, \dots, n$$

**Chú ý:**
* $P(X = x_0) = b(x_0; n, p)$
* $P(X \le r) = \sum_{x=0}^{r} b(x; n, p)$ được tính sẵn ở **Bảng A.1**, với $n = 1, 2, \dots, 20$ và $p$ từ $0,1$ đến $0,9$.

**Định lí:** Nếu $X \sim b(x; n, p)$ thì:
$$\mu = E(X) = np \quad \text{và} \quad D(X) = \sigma^2 = npq$$

* **Ví dụ 1:** Xác suất để một bệnh nhân sống sót sau khi mắc một loại bệnh hiếm thấy về máu là $0,4$. Nếu biết rằng đã có 15 người mắc loại bệnh này, tìm xác suất để:
  a) có ít nhất 10 người sống sót;
  b) có từ 2 đến 8 người sống sót;
  c) có đúng 5 người sống sót;
  d) tìm trung bình bệnh nhân sống sót.

---

## 7.2. Phân phối siêu bội
Chọn ngẫu nhiên cùng lúc $n$ phần tử từ tập có $N$ phần tử trong đó có $k$ phần tử được đặt tên là thành công còn $N - k$ phần tử thất bại.

**Định nghĩa phân phối siêu bội:**  
Gọi $X$ là số phần tử thành công trong phép thử siêu bội, ký hiệu $X \sim h(x; N, n, k)$, có hàm xác suất:
$$P(X = x) = h(x; N, n, k) = \begin{cases} \frac{C_k^x C_{N-k}^{n-x}}{C_N^n}, & \text{khi } x = 0, 1, 2, \dots, n \\ 0, & \text{khi } x \ne 0, 1, 2, \dots, n \end{cases}$$

**Định lí:** Nếu $X \sim h(x; N, n, k)$ thì BNN $X$ có trung bình và phương sai:
$$\mu = \frac{nk}{N}; \quad \sigma^2 = \frac{N - n}{N - 1} \cdot \frac{nk}{N} \left(1 - \frac{k}{N}\right)$$

* **Ví dụ:** Một hộp có 10 bóng xanh, 3 bóng đỏ, 7 bóng vàng. Lấy ngẫu nhiên ra cùng lúc 5 quả bóng. Tìm xác suất để:
  a) Có đúng 3 bóng xanh lấy được.
  b) Có ít nhất 2 bóng xanh lấy được.
  c) Trung bình lấy được bao nhiêu quả xanh?

---

## 7.3. Phân phối chuẩn

**Định nghĩa 1:** Biến ngẫu nhiên liên tục $X$ được gọi là biến ngẫu nhiên chuẩn, ký hiệu $X \sim n(x; \mu, \sigma)$, nếu hàm mật độ là:
$$n(x; \mu, \sigma) = \frac{1}{\sigma \sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}, \quad -\infty < x < +\infty$$
**Định lí:** Nếu $X \sim n(x; \mu, \sigma)$ thì $E(X) = \mu$ và $D(X) = \sigma^2$.

**Định nghĩa 2 (Phân phối chuẩn tắc):**  
Phân phối của biến ngẫu nhiên chuẩn có trung bình $\mu = 0$ và phương sai $\sigma^2 = 1$ được gọi là phân phối tiêu chuẩn, ký hiệu $Z \sim n(z; 0, 1)$ với hàm mật độ:
$$n(z; 0, 1) = \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}, \quad -\infty < z < +\infty$$
**Chú ý:** Nếu $X \sim n(x; \mu, \sigma)$ thì $Z = \frac{X - \mu}{\sigma} \sim n(z; 0, 1)$.

### Diện tích phần nằm bên dưới đường cong chuẩn
* Nếu $X \sim n(x; \mu, \sigma)$ thì:
  $$P(x_1 < X < x_2) = \int_{x_1}^{x_2} n(x; \mu, \sigma) \, dx = \frac{1}{\sigma \sqrt{2\pi}} \int_{x_1}^{x_2} e^{-\frac{(x-\mu)^2}{2\sigma^2}} \, dx$$
* Nếu $Z \sim n(z; 0, 1)$ thì $P(Z < z)$ là phần diện tích bên trái điểm $z$ phía dưới đường cong tiêu chuẩn, trên trục hoành. Giá trị $P(Z < z)$ được cho bởi **Bảng A.3**.

**Ví dụ:**
* **Ví dụ 1:** Cho $Z \sim n(z; 0, 1)$. Hãy:
  a) Tìm $P(Z < 1.75)$
  b) Tìm $z$ sao cho $P(Z < z) = 0.975$
  c) Tìm $z_{\alpha/2}$ sao cho $P(Z > z_{\alpha/2}) = \alpha/2$ với $\alpha = 0.04$
  d) Tìm $k$ sao cho $P(Z > k) = 0,3015$
  e) Tìm $k$ sao cho $P(k < Z < -0,18) = 0,4197$
* **Ví dụ 2:** Cho $X$ là BNN có phân phối chuẩn với trung bình là 30, độ lệch chuẩn 5:
  a) Tìm xác suất để $X$ nhận giá trị lớn hơn 36.
  b) Tìm $P(X \ge 25)$.
  c) Tìm $k$ sao cho $P(X < k) = 0,98$.
  d) Tìm $x$ sao cho phần nằm bên trái $x$ dưới đường cong chuẩn có diện tích là $15\%$.
* **Ví dụ 3:** Một loại bóng đèn thắp sáng có tuổi thọ tuân theo phân phối chuẩn với trung bình tuổi thọ là $800\text{h}$ và độ lệch chuẩn là $40\text{h}$.
  a) Tìm xác suất để bóng đèn có tuổi thọ từ $778\text{h}$ đến $834\text{h}$.
  b) Cần đặt ra thời gian bảo hành cho bóng là bao nhiêu giờ để sao cho công ty sản xuất bóng đó chỉ phải bảo hành cho nhiều nhất $11,2\%$ tổng số bóng.
  c) Nếu có $1000$ bóng. Hỏi rằng có bao nhiêu bóng loại A (loại mà có tuổi thọ từ $890\text{h}$)?

### Bài tập về nhà
$3 \text{ (tr. 127)}; 4 \text{ (tr. 130)}; 4, 7, 11, 15 \text{ (tr. 140-142)}; 1, 5, 15, 16 \text{ (tr. 148-150)}; 2, 5, 10, 11, 13, 14 \text{ (tr. 178-181)}$.

---

# Bài 8: MẪU NGẪU NHIÊN. MỘT SỐ THỐNG KÊ QUAN TRỌNG

## 8.1. Mẫu ngẫu nhiên
* **Tổng thể:** Tập hợp gồm tất cả các đối tượng có chung một đặc tính nào đó mà ta đang quan tâm.
* **Mẫu & Cỡ mẫu:** Việc chọn ra từ tổng thể một tập con bất kỳ gọi là phép lấy mẫu. Tập con này gọi là một *mẫu*, số lượng phần tử trong mẫu gọi là *cỡ mẫu* ($n$).
* **Mẫu ngẫu nhiên:** Nếu việc chọn mẫu được tiến hành một cách ngẫu nhiên và các quan sát là độc lập.
* Tổng thể được đặc trưng bởi BNN $X$ có kỳ vọng $\mu$ (trung bình tổng thể) và phương sai $\sigma^2$ (phương sai tổng thể).
* Một mẫu ngẫu nhiên cỡ $n$ có thể cho bởi dãy $X_1; X_2; \dots; X_n$ hoặc cho bởi bảng tần số:

| $X$ | $x_1$ | $x_2$ | $\dots$ | $x_k$ |
| :--- | :---: | :---: | :---: | :---: |
| **Tần số** | $n_1$ | $n_2$ | $\dots$ | $n_k$ |

với $n = n_1 + n_2 + \dots + n_k$.

---

## 8.2. Một số thống kê quan trọng
**Định nghĩa:** *Thống kê* là hàm của các biến ngẫu nhiên nằm trong một mẫu ngẫu nhiên.

### Trung bình mẫu và phương sai mẫu
Cho $X_1, X_2, \dots, X_n$ là một mẫu ngẫu nhiên cỡ $n$. Khi đó:
* **Trung bình mẫu:**
  $$\overline{X} = \frac{\sum_{i=1}^{n} X_i}{n}, \quad \text{giá trị trung bình mẫu: } \overline{x} = \frac{\sum_{i=1}^{n} x_i}{n}$$
* **Phương sai mẫu:**
  $$S^2 = \frac{\sum_{i=1}^{n} (X_i - \overline{X})^2}{n - 1}, \quad \text{giá trị phương sai mẫu: } s^2 = \frac{\sum_{i=1}^{n} (x_i - \overline{x})^2}{n - 1}$$
* **Độ lệch chuẩn mẫu:** $s = \sqrt{s^2}$.

**Phân biệt ký hiệu:**
* Trung bình, phương sai tổng thể: $\mu$ và $\sigma^2$.
* Trung bình, phương sai mẫu: $\overline{x}$ và $s^2$.

**Ví dụ:**
* **Ví dụ 1:** Một vị thanh tra thực phẩm kiểm tra một mẫu ngẫu nhiên 7 hộp cá ngừ có cùng nhãn hiệu để xác định phần trăm các tạp chất lạ: $1,8; 2,1; 1,7; 1,6; 0,9; 2,7$ và $1,8$. Hãy tính trung bình mẫu, phương sai mẫu. *(ĐS: $\overline{x} = 1,8; s = 0,5416; s^2 = 0,2933$)*.
* **Ví dụ 2:** Đo trọng lượng (gam) của các quả trứng gà cho số liệu:

| Khối lượng | $150$ | $160$ | $165$ | $170$ | $180$ | $185$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Số quả** | $4$ | $16$ | $25$ | $30$ | $15$ | $10$ |

Tính $\overline{x}; s$. *(ĐS: $\overline{x} = 169,35; s = 8,7229$)*.

---

## 8.3. Hàm phân phối xác suất của một số thống kê

### Phân phối lấy mẫu của trung bình mẫu
Giả sử một mẫu ngẫu nhiên cỡ $n$ (mọi $n$) được lấy từ tổng thể chuẩn với kỳ vọng là $\mu$ và phương sai là $\sigma^2$. Khi đó $\overline{X}$ có phân phối chuẩn với kỳ vọng $\mu_{\overline{X}} = \mu$ và phương sai $\sigma_{\overline{X}}^2 = \frac{\sigma^2}{n}$. Tức là:
$$Z = \frac{\overline{X} - \mu}{\sigma / \sqrt{n}} \sim n(z; 0, 1)$$

### Định lý giới hạn trung tâm
Nếu $\overline{X}$ là trung bình của một mẫu ngẫu nhiên có kích thước $n$ được lấy từ một tổng thể có giá trị trung bình là $\mu$ và phương sai hữu hạn $\sigma^2$, thì:
$$Z = \frac{\overline{X} - \mu}{\sigma / \sqrt{n}} \sim n(z; 0, 1) \quad \text{khi } n \text{ đủ lớn } (n \ge 30)$$

### Phân phối Student
Mẫu ngẫu nhiên cỡ $n$ lấy ra từ tổng thể xấp xỉ chuẩn (hoặc chuẩn) thì:
$$T = \frac{\overline{X} - \mu}{s / \sqrt{n}}$$
có phân phối $t$ bậc tự do $v = n - 1$. Giá trị $t_\alpha, \alpha \in (0, 1)$ với bậc $v$ được cho bởi **Bảng A.4** thỏa mãn: $P(T > t_\alpha) = \alpha$.

---

## 8.4. Hướng dẫn tính các thống kê trên máy tính Casio

### Đối với máy Casio fx-500MS hoặc 570MS
* **Bước 1:** Xóa toàn bộ dữ liệu cũ: `SHIFT` `MODE` `3` `=`
* **Bước 2:** Vào chế độ SD: `MODE` `2` (500MS), hoặc `MODE` `MODE` `2` (570MS)
* **Bước 3:** Nhập số liệu:
  * Dãy $X_1; X_2; \dots; X_n$: Nhập `X1 M+ X2 M+ ... Xn M+`
  * Bảng tần số: Nhập `X1 ; n1 M+ X2 ; n2 M+ ... Xk ; nk M+`
* **Bước 4:** Lấy kết quả:
  * `SHIFT` `S-VAR` `1` `=` $\rightarrow \overline{x}$
  * `SHIFT` `S-VAR` `3` `=` $\rightarrow s$; tiếp `x^2` `=` $\rightarrow s^2$
  * `SHIFT` `S-SUM` `1` `=` $\rightarrow \sum x_i^2$
  * `SHIFT` `S-SUM` `2` `=` $\rightarrow \sum x_i$
  * `SHIFT` `S-SUM` `3` `=` $\rightarrow n$

### Đối với máy Casio fx-500ES hoặc 570ES hoặc VN-PLUS
* **Bước 1:** Bật/tắt cột tần số: `SHIFT` `MODE` `▼` `4` (`4: STAT`). Chọn `1` (`ON`) nếu có tần số; chọn `2` (`OFF`) nếu không có tần số.
* **Bước 2:** Vào chế độ STAT: `MODE` `3` (`3: STAT`) $\rightarrow$ `1` (`1-VAR`).
* **Bước 3:** Nhập số liệu vào bảng, nhập xong ấn `AC`.
* **Bước 4:** Lấy kết quả:
  * `SHIFT` `STAT` `5` (`Var`) $\rightarrow$ `1` `=` ($n$); `2` `=` ($\overline{x}$); `4` `=` ($s$).
  * `SHIFT` `STAT` `4` (`Sum`) $\rightarrow$ `1` `=` ($\sum x_i^2$); `2` `=` ($\sum x_i$).

---

# Bài 9: BÀI TOÁN ƯỚC LƯỢNG TRUNG BÌNH

## 9.1. Các phương pháp ước lượng truyền thống
* **9.1.1. Ước lượng điểm:** Ước lượng điểm về một tham số chung của tổng thể $\theta$ nào đó là một giá trị đơn $\hat{\theta}$ của một thống kê $\hat{\Theta}$.
  * Ví dụ: $\overline{x}$ là ước lượng điểm của $\mu$; $\hat{p} = \frac{x}{n}$ là ước lượng điểm của tỷ lệ $p$.
* **9.1.2. Ước lượng khoảng:** Cho trước $\alpha \in (0; 1)$. Khoảng tin cậy cho tham số tổng thể $\theta$ với độ tin cậy $(1 - \alpha)100\%$ là khoảng $(\hat{\Theta}_L; \hat{\Theta}_U)$ nếu như:
  $$P(\hat{\Theta}_L < \theta < \hat{\Theta}_U) = 1 - \alpha$$
  ($1 - \alpha$ được gọi là hệ số tin cậy).

---

## 9.2. Ước lượng cho một kỳ vọng ($\mu$)

### 9.2.1. Khoảng tin cậy cho kỳ vọng $\mu$, khi $\sigma$ đã biết
* **Công thức khoảng tin cậy $(1 - \alpha)100\%$:**
  $$\overline{x} - z_{\alpha/2} \frac{\sigma}{\sqrt{n}} < \mu < \overline{x} + z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$
  Trong đó $z_{\alpha/2}$ tra bảng A.3 thỏa mãn $P(Z > z_{\alpha/2}) = \frac{\alpha}{2} \Leftrightarrow P(Z < z_{\alpha/2}) = 1 - \frac{\alpha}{2}$.
* **Sai số ước lượng:**
  $$|\overline{x} - \mu| < \varepsilon = z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$
* **Cỡ mẫu tối thiểu** để sai số không vượt quá $\varepsilon$:
  $$n = \left[ \left(\frac{z_{\alpha/2} \sigma}{\varepsilon}\right)^2 \right] + 1$$
  *(với $[a]$ là phần nguyên của $a$)*.

* **Ví dụ 1:** Hàm lượng kẽm trung bình thu được khi đo ở 35 địa điểm khác nhau trên một dòng sông là $2,5\text{ g/ml}$. Biết rằng hàm lượng kẽm của dòng sông đó tuân theo phân phối có độ lệch chuẩn của tổng thể là $0,3$.
  a) Hãy tìm các khoảng tin cậy $95\%$ cho hàm lượng kẽm trung bình của dòng sông đó. *(ĐS: $2.4006 < \mu < 2.5994$)*
  b) Hãy tìm các khoảng tin cậy $98\%$ cho hàm lượng kẽm trung bình của dòng sông đó. *(ĐS: $2.3818 < \mu < 2.6182$)*
  c) Tìm sai số khi ước lượng khoảng $95\%$ cho lượng kẽm trung bình của dòng sông. *(ĐS: $|\overline{x} - \mu| < 0.0994$)*
  d) Nếu ta muốn với độ tin cậy $95\%$ sai số của ước lượng $\overline{x}$ cho $\mu$ không vượt quá $0,05$, thì cỡ mẫu tối thiểu phải là bao nhiêu? *(ĐS: $n = 139$)*.

### 9.2.2. Khoảng tin cậy cho $\mu$ khi $\sigma$ chưa biết

#### 1) Trường hợp cỡ mẫu nhỏ ($n < 30$)
Tổng thể có phân phối chuẩn (hoặc xấp xỉ chuẩn), khoảng tin cậy $(1 - \alpha)100\%$ cho $\mu$:
$$\overline{x} - t_{\alpha/2} \frac{s}{\sqrt{n}} < \mu < \overline{x} + t_{\alpha/2} \frac{s}{\sqrt{n}}$$
trong đó $t_{\alpha/2}$ tra bảng A.4 với $v = n - 1$ bậc tự do sao cho $P(T > t_{\alpha/2}) = \alpha/2$.
* **Sai số:** $|\overline{x} - \mu| < \varepsilon = t_{\alpha/2} \frac{s}{\sqrt{n}}$.

#### 2) Trường hợp cỡ mẫu lớn ($n \ge 30$)
$$\overline{x} - z_{\alpha/2} \frac{s}{\sqrt{n}} < \mu < \overline{x} + z_{\alpha/2} \frac{s}{\sqrt{n}}$$
với $z_{\alpha/2}$ tra bảng A.3.
* **Sai số:** $|\overline{x} - \mu| < \varepsilon = z_{\alpha/2} \frac{s}{\sqrt{n}}$.

**Ví dụ:**
* **Ví dụ 1:** Một mẫu được lấy từ tổng thể có phân phối xấp xỉ chuẩn với số liệu: $9,8; 10,2; 10,4; 9,8; 10,0; 10,2$ và $9,6$. Hãy tìm khoảng tin cậy $95\%$ cho giá trị trung bình của tổng thể. *(ĐS: $9.7384 < \mu < 10.2616; s = 0,2828, \overline{x} = 10,0$)*.
* **Ví dụ 2:** Kiểm tra một lượng trứng gà tại một cơ sở ấp trứng tại Bắc Ninh:

| Khối lượng (gam) | $155$ | $160$ | $165$ | $170$ | $180$ | $185$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Số quả** | $10$ | $15$ | $35$ | $20$ | $14$ | $6$ |

Hãy tìm khoảng tin cậy $98\%$ cho khối lượng trung bình của trứng gà tại cơ sở đó. *(ĐS: $165.6225 < \mu < 169.4758; \overline{x} = 167,55; s = 8,2724$)*.

---

## 9.3. Khoảng tin cậy cho hiệu hai trung bình ($\mu_1 - \mu_2$)

### 9.3.1. Khi đã biết $\sigma_1; \sigma_2$
$$(\overline{x}_1 - \overline{x}_2) - z_{\alpha/2} \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + z_{\alpha/2} \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}$$
*(Lưu ý: Tổng thể cần phân phối xấp xỉ chuẩn khi $n_1 < 30$ hoặc $n_2 < 30$).*

* **Ví dụ:** Cho hai tổng thể $A$ và $B$ với độ lệch chuẩn lần lượt là $6$ và $8$. Một mẫu từ $A$ có cỡ là $50$, cho giá trị trung bình mẫu là $39$. Một mẫu từ $B$ có cỡ là $75$, cho giá trị trung bình là $42$. Tìm khoảng tin cậy $96\%$ cho hiệu trung bình của tổng thể $A$ và $B$. *(ĐS: $-8,5714 < \mu_1 - \mu_2 < -3,4286$)*.

### 9.3.2. Khi chưa biết $\sigma_1; \sigma_2$ nhưng giả thiết $\sigma_1^2 = \sigma_2^2$

#### 1) Trường hợp cỡ mẫu nhỏ ($n_1 < 30$ hoặc $n_2 < 30$)
$$(\overline{x}_1 - \overline{x}_2) - t_{\alpha/2} s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + t_{\alpha/2} s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}$$
trong đó $t_{\alpha/2}$ tra bảng A.4 với bậc tự do $v = n_1 + n_2 - 2$, và phương sai gộp:
$$s_p = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}$$

#### 2) Trường hợp cỡ mẫu lớn ($n_1 \ge 30$ và $n_2 \ge 30$)
$$(\overline{x}_1 - \overline{x}_2) - z_{\alpha/2} \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} < \mu_1 - \mu_2 < (\overline{x}_1 - \overline{x}_2) + z_{\alpha/2} \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

**Ví dụ:**
* **Ví dụ 1:** Cho hai tổng thể $A$ và $B$. Một mẫu từ $A$ có cỡ là $12$, cho giá trị trung bình là $3,11$ và độ lệch tiêu chuẩn $0,771$. Một mẫu từ $B$ có cỡ là $10$, cho giá trị trung bình là $2,04$ và phương sai là $0,2007$. Tìm khoảng tin cậy $90\%$ cho hiệu trung bình của tổng thể $A$ và $B$. *(ĐS: $0,5929 < \mu_1 - \mu_2 < 1,5471$)*.
* **Ví dụ 2:** Điểm môn Toán từ một số học sinh của hai trường $A$ và $B$:
  * $A$: $7.5; 5.0; 7.0; 7.5; 8.0; 9.5; 9.5; 9.0; 9.0$
  * $B$: $8.5; 9.5; 7.5; 3.5; 4.5; 8.5; 10.0; 9.0; 9.5$
  Hãy tìm khoảng tin cậy cho hiệu trung bình điểm Toán của hai trường đó với độ tin cậy $97\%$. *(ĐS: $-0,2080 < \mu_1 - \mu_2 < 1,2080$)*.

### Bài tập về nhà
* Khoảng tin cậy cho 1 trung bình: $4, 6, 8, 10, 13, 15 \text{ (tr. 278-279)}$
* Khoảng tin cậy cho hiệu hai trung bình: $1, 4, 6, 7, 8, 9 \text{ (tr. 290-291)}$

---

# Bài 10: BÀI TOÁN ƯỚC LƯỢNG TỶ LỆ

## 10.1. Ước lượng cho một tỷ lệ cỡ mẫu lớn ($n \ge 30$)
Lấy ra một mẫu cỡ $n$ thấy có $x$ phần tử có tính chất $A$. Ước lượng điểm cho tỷ lệ $p$ là $\hat{p} = \frac{x}{n}$, đặt $\hat{q} = 1 - \hat{p}$.

* **Khoảng tin cậy $(1 - \alpha)100\%$ cho tỷ lệ $p$:**
  $$\hat{p} - z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}} < p < \hat{p} + z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}}$$
* **Khi đã biết ước lượng điểm $\hat{p}$:**
  * Sai số: $|\hat{p} - p| < \varepsilon = z_{\alpha/2} \sqrt{\frac{\hat{p}\hat{q}}{n}}$
  * Cỡ mẫu tối thiểu: $n = \left[ \frac{z_{\alpha/2}^2 \hat{p}\hat{q}}{\varepsilon^2} \right] + 1$
* **Khi chưa biết $\hat{p}$:**
  * Sai số: $|\hat{p} - p| < \varepsilon = \frac{z_{\alpha/2}}{2\sqrt{n}}$
  * Cỡ mẫu tối thiểu: $n = \left[ \frac{z_{\alpha/2}^2}{4\varepsilon^2} \right] + 1$

**Ví dụ:**
* **Ví dụ 1:** Điều tra ngẫu nhiên $500$ gia đình có tivi ở thành phố Hamilton, Canada, thấy rằng có $340$ gia đình sử dụng chương trình HBO.
  a) Hãy tìm khoảng tin cậy $95\%$ cho tỷ lệ gia đình sử dụng chương trình HBO trong thành phố này.
  b) Với độ tin cậy $95\%$, tìm sai số khi dùng $\hat{p}$ làm ước lượng điểm cho $p$?
  c) Muốn sai số không vượt quá $0,02$, thì với độ tin cậy $95\%$, cỡ mẫu tối thiểu phải dùng là bao nhiêu?
  d) Nếu thành phố đó có $15000$ hộ gia đình có ti vi. Hỏi rằng với độ tin cậy $95\%$ thì có tối đa và tối thiểu bao nhiêu hộ gia đình sử dụng chương trình HBO?
* **Ví dụ 2:** Trong Ví dụ 1, cần cỡ mẫu bao nhiêu để với độ tin cậy $95\%$ ước lượng của $p$ nằm trong khoảng $0,02$ (khi chưa biết $\hat{p}$)?
* **Ví dụ 3:** Gieo thử $400$ hạt giống thì thấy có $20$ hạt không nảy mầm.
  a) Tỷ lệ hạt giống không nảy mầm tối đa là bao nhiêu, với độ tin cậy là $96\%$.
  b) Để sai số của ước lượng là thấp hơn $0,05$ thì số lượng hạt gieo thử ít nhất là bao nhiêu?

---

## 10.2. Ước lượng cho hiệu hai tỷ lệ, cỡ mẫu lớn ($n_1 \ge 30, n_2 \ge 30$)
Ước lượng điểm cho $p_1 - p_2$ là $\hat{p}_1 - \hat{p}_2 = \frac{x_1}{n_1} - \frac{x_2}{n_2}$.

* **Khoảng tin cậy $(1 - \alpha)100\%$ cho $p_1 - p_2$:**
  $$(\hat{p}_1 - \hat{p}_2) - z_{\alpha/2} \sqrt{\frac{\hat{p}_1 \hat{q}_1}{n_1} + \frac{\hat{p}_2 \hat{q}_2}{n_2}} < p_1 - p_2 < (\hat{p}_1 - \hat{p}_2) + z_{\alpha/2} \sqrt{\frac{\hat{p}_1 \hat{q}_1}{n_1} + \frac{\hat{p}_2 \hat{q}_2}{n_2}}$$

**Ví dụ:**
* **Ví dụ 1:** Trong $1500$ sản phẩm được sản xuất theo quy trình cũ người ta thấy có $75$ phế phẩm, sử dụng quy trình mới thì trong $2000$ sản phẩm người ta đếm được $80$ phế phẩm. Tìm khoảng tin cậy $90\%$ cho hiệu tỷ lệ phế phẩm của 2 quy trình cũ và mới, từ đó cho biết việc cải tiến có đem lại chất lượng tốt hơn không?
* **Ví dụ 2:** Vào năm 1999, phỏng vấn ngẫu nhiên $1500$ nam giới thì tỷ lệ hút thuốc lá là $43\%$. Sau 5 năm vận động, phỏng vấn $1000$ người thì thấy tỉ lệ hút thuốc là $38\%$. Với độ tin cậy $95\%$, ước lượng tỷ lệ người hút thuốc lá đã giảm trong 5 năm vận động.
* **Ví dụ 3:** Kiểm tra một lượng trứng gà tại Bắc Ninh (bảng ở Bài 9 - Ví dụ 2). Tìm khoảng tin cậy $96\%$ cho tỷ lệ trứng gà đạt chuẩn (biết trứng đạt chuẩn có khối lượng từ $160\text{g}$ đến $170\text{g}$).

### Bài tập về nhà
$1, 3, 7, 8, 14, 15, 17, 18, 19 \text{ (tr. 299-300)}$.

---

# Bài 11: KIỂM ĐỊNH GIẢ THUYẾT VỀ TRUNG BÌNH

## 11.1. Các khái niệm chung
* **Giả thuyết thống kê ($H_0$) & Đối thuyết ($H_1$):** Một sự xác nhận hay phỏng đoán liên quan tới một hay nhiều tổng thể. Khi bác bỏ $H_0$ đồng nghĩa với việc chấp nhận $H_1$.
* **Chỉ tiêu kiểm định, miền bác bỏ ($D$), miền chấp nhận:** Thống kê mẫu dùng để kiểm định gọi là chỉ tiêu kiểm định. Nếu giá trị chỉ tiêu kiểm định rơi vào miền bác bỏ $D$ thì ta bác bỏ $H_0$, chấp nhận $H_1$.
* **Mức ý nghĩa ($\alpha$):**
  * Bác bỏ một giả thuyết đúng $\rightarrow$ *Sai lầm loại I*, $\alpha = P(\text{Sai lầm loại I})$.
  * Chấp nhận một giả thuyết sai $\rightarrow$ *Sai lầm loại II*, $\beta = P(\text{Sai lầm loại II})$.

### Các bước giải bài toán kiểm định giả thuyết
1. Gọi tên tham số cần kiểm định ($\mu, p, \dots$), tóm tắt số liệu và khẳng định dạng bài toán.
2. Đặt cặp giả thuyết $H_0$ và đối thuyết $H_1$ phù hợp.
3. Chọn chỉ tiêu kiểm định và tính giá trị quan sát từ mẫu.
4. Với mức ý nghĩa $\alpha$, tra bảng tìm giá trị tới hạn và xác định miền bác bỏ $D$.
5. Kiểm tra giá trị quan sát có thuộc $D$ hay không và đưa ra kết luận.

### Kiểm định một phía và kiểm định hai phía
* **Kiểm định hai phía:** $H_0: \theta = \theta_0; \quad H_1: \theta \ne \theta_0 \Rightarrow D = (-\infty, -c_{\alpha/2}] \cup [c_{\alpha/2}, +\infty)$.
* **Kiểm định một phía (bên phải):** $H_0: \theta = \theta_0; \quad H_1: \theta > \theta_0 \Rightarrow D = [c_{\alpha}, +\infty)$.
* **Kiểm định một phía (bên trái):** $H_0: \theta = \theta_0; \quad H_1: \theta < \theta_0 \Rightarrow D = (-\infty, -c_{\alpha}]$.

---

## 11.2. Kiểm định về một trung bình ($\mu = \mu_0$)

### 11.2.1. Khi $\sigma$ đã biết
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{\overline{X} - \mu_0}{\sigma / \sqrt{n}} \implies z = \frac{\overline{x} - \mu_0}{\sigma / \sqrt{n}}$$
* Giá trị tới hạn $z_{\text{th}} = z_{\alpha/2}$ (hai phía) hoặc $z_{\alpha}$ (một phía) tra **Bảng A.3**.
* **Ví dụ:** Một nhà sản xuất khẳng định rằng khối lượng trung bình của dây câu có thể chịu là $8\text{ kg}$, với độ lệch chuẩn là $0,5\text{ kg}$. Kiểm tra ngẫu nhiên $50$ dây thấy khối lượng trung bình là $7,8\text{ kg}$. Hãy kiểm định khẳng định của nhà sản xuất với mức ý nghĩa $0,01$.

### 11.2.2. Khi $\sigma$ chưa biết, cỡ mẫu nhỏ ($n < 30$)
* **Chỉ tiêu kiểm định:**
  $$T = \frac{\overline{X} - \mu_0}{s / \sqrt{n}} \implies t = \frac{\overline{x} - \mu_0}{s / \sqrt{n}}$$
* Giá trị tới hạn $t_{\text{th}} = t_{\alpha/2}$ (hai phía) hoặc $t_{\alpha}$ (một phía) tra **Bảng A.4** với bậc tự do $v = n - 1$.
* **Ví dụ:** Một báo cáo khẳng định mỗi máy hút bụi tiêu thụ $46\text{ kWh/năm}$. Từ một mẫu gồm $12$ gia đình, máy hút bụi tiêu thụ trung bình $42\text{ kWh/năm}$ với độ lệch chuẩn $11,9\text{ kWh}$. Với mức ý nghĩa $0,05$, khẳng định đó có cơ sở không?

### 11.2.3. Khi $\sigma$ chưa biết, cỡ mẫu lớn ($n \ge 30$)
* Dùng chỉ tiêu $T$ (hoặc $Z$ thay $\sigma$ bởi $s$), tra **Bảng A.3** tìm $z_{\text{th}} = z_{\alpha/2}$ (hai phía) hoặc $z_{\alpha}$ (một phía).
* **Ví dụ 1:** Một mẫu ngẫu nhiên gồm $100$ giấy báo tử ở Mỹ cho thấy tuổi thọ trung bình là $71,8$ năm, độ lệch chuẩn tổng thể là $8,9$ năm. Với mức ý nghĩa $0,05$, có thể cho rằng tuổi thọ trung bình hiện nay là hơn $70$ năm không?
* **Ví dụ 2:** Từ bảng số liệu trứng gà ở Bài 9 (Ví dụ 2), có ý kiến cho rằng trọng lượng trung bình trứng gà đạt cùng lắm $175\text{ gam}$. Ý kiến đó có chấp nhận được không với mức ý nghĩa $0,04$?

---

## 11.3. Kiểm định cho hiệu hai trung bình ($\mu_1 - \mu_2 = d_0$)

### 11.3.1. Khi $\sigma_1^2, \sigma_2^2$ đã biết
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{(\overline{X}_1 - \overline{X}_2) - d_0}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}} \implies z = \frac{(\overline{x}_1 - \overline{x}_2) - d_0}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}}$$
* Tra **Bảng A.3** tìm $z_{\alpha/2}$ hoặc $z_{\alpha}$.
* **Ví dụ:** Mẫu $n_1 = 25, \sigma_1 = 5, \overline{x}_1 = 80$. Mẫu $n_2 = 6, \sigma_2 = 3, \overline{x}_2 = 75$. Kiểm định giả thuyết rằng không có sự sai khác về chất lượng giữa hai tổng thể, với mức ý nghĩa $0,05$.

### 11.3.2. Khi $\sigma_1, \sigma_2$ chưa biết nhưng $\sigma_1 = \sigma_2$
* **Chỉ tiêu kiểm định (cỡ mẫu nhỏ):**
  $$T = \frac{(\overline{X}_1 - \overline{X}_2) - d_0}{s_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}} \quad \text{với } s_p = \sqrt{\frac{s_1^2(n_1 - 1) + s_2^2(n_2 - 1)}{n_1 + n_2 - 2}}$$
* Tra **Bảng A.4** với bậc tự do $v = n_1 + n_2 - 2$.
* **Ví dụ:** Kiểm tra $12$ miếng kim loại I có trung bình mài mòn là $84$, độ lệch chuẩn mẫu là $4$; $10$ miếng kim loại II có trung bình là $81$, độ lệch chuẩn mẫu là $5$. Với mức ý nghĩa $0,05$, mức độ mài mòn của kim loại I có hơn kim loại II không?

### Bài tập về nhà
* Cho một trung bình: $1, 2, 7, 8, 11 \text{ (tr. 351-352)}$
* Cho hai trung bình: $10, 14, 17, 18, 24 \text{ (tr. 352-353)}$

---

# Bài 12: KIỂM ĐỊNH CHO TỶ LỆ

## 12.1. Kiểm định cho một tỷ lệ (cỡ mẫu lớn)
* **Giả thuyết:** $H_0: p = p_0$; Đối thuyết $H_1: p \ne p_0$ (hoặc $p > p_0, p < p_0$).
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{\hat{P} - p_0}{\sqrt{\frac{p_0 q_0}{n}}} \implies z = \frac{\hat{p} - p_0}{\sqrt{\frac{p_0 q_0}{n}}} \quad (q_0 = 1 - p_0)$$
* Tra **Bảng A.3** tìm $z_{\alpha/2}$ hoặc $z_{\alpha}$.

**Ví dụ:**
* **Ví dụ 1:** Loại thuốc an thần cũ chỉ có tác động tới $60\%$ người sử dụng. Thử nghiệm thuốc mới với $100$ người thấy có tác dụng với $70$ người. Có thể tin rằng thuốc mới tốt hơn loại thường dùng với mức ý nghĩa $0,04$ không?
* **Ví dụ 2:** Một nhà nghiên cứu khẳng định tỷ lệ mắc sốt xuất huyết ở Hà Nội cùng lắm là $1,5\%$. Khảo sát $1000$ người thấy có $20$ người mắc. Kiểm định khẳng định trên với mức ý nghĩa $0,05$.

---

## 12.2. Kiểm định cho hiệu hai tỷ lệ (cỡ mẫu lớn)
* **Giả thuyết:** $H_0: p_1 = p_2$; Đối thuyết $H_1: p_1 \ne p_2$ (hoặc $p_1 > p_2, p_1 < p_2$).
* **Chỉ tiêu kiểm định:**
  $$Z = \frac{\hat{P}_1 - \hat{P}_2}{\sqrt{\hat{p}\hat{q}\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \implies z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}\hat{q}\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$
  Trong đó: $\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \quad \hat{q} = 1 - \hat{p}$.

**Ví dụ:**
* **Ví dụ 1:** Có $120/200$ cử tri trong thành phố đồng ý xây nhà máy hóa chất và $240/500$ cử tri ở ngoại ô đồng ý. Có thể cho rằng tỷ lệ đồng ý ở hai nơi là như nhau với mức ý nghĩa $0,025$ không?
* **Ví dụ 2:** Thống kê đỗ đại học của hai trường THPT:

| Trường | Số học sinh | Số lượng đỗ |
| :---: | :---: | :---: |
| **A** | $150$ | $120$ |
| **B** | $200$ | $165$ |

Với mức ý nghĩa $0,02$, có thể khẳng định trường A có tỷ lệ đỗ đại học thấp hơn trường B không?

### Bài tập về nhà
$5, 7, 10 \text{ (tr. 360-361)}; 1, 4, 10, 12 \text{ (tr. 379-382)}$.

---

# Bài 13: HỒI QUY VÀ TƯƠNG QUAN TUYẾN TÍNH

## Mô hình hồi quy tuyến tính đơn
* Đường hồi quy tổng thể: $\mu_{Y|x} = \alpha + \beta x$.
* Mô hình hồi quy tuyến tính đơn: $Y = \mu_{Y|x} + E = \alpha + \beta x + E$ (với $E$ là sai số ngẫu nhiên).
* Đường hồi quy thực nghiệm (ước lượng): $\hat{y} = a + bx$.

---

## 13.1. Ước lượng điểm cho các hệ số hồi quy theo phương pháp bình phương tối thiểu
Cho mẫu $(x_i, y_i), i = 1, 2, \dots, n$, ta tìm $a, b$ để cực tiểu hóa tổng bình phương sai số:
$$SSE = \sum_{i=1}^{n} e_i^2 = \sum_{i=1}^{n} (y_i - \hat{y}_i)^2 = \sum_{i=1}^{n} (y_i - a - bx_i)^2$$

**Công thức tính $b$ và $a$:**
$$b = \frac{n \sum_{i=1}^{n} x_i y_i - \left(\sum_{i=1}^{n} x_i\right)\left(\sum_{i=1}^{n} y_i\right)}{n \sum_{i=1}^{n} x_i^2 - \left(\sum_{i=1}^{n} x_i\right)^2} = \frac{\sum_{i=1}^{n} (x_i - \overline{x})(y_i - \overline{y})}{\sum_{i=1}^{n} (x_i - \overline{x})^2} = \frac{S_{xy}}{S_{xx}}$$
$$a = \frac{\sum_{i=1}^{n} y_i - b \sum_{i=1}^{n} x_i}{n} = \overline{y} - b\overline{x}$$

---

## 13.2. Ước lượng không chệch của phương sai ($\sigma^2$)
$$s^2 = \frac{SSE}{n - 2} = \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{n - 2} = \frac{S_{yy} - b S_{xy}}{n - 2}$$

**Các ký hiệu tính toán nhanh:**
* $S_{xx} = \sum_{i=1}^{n} (x_i - \overline{x})^2 = \sum_{i=1}^{n} x_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} x_i\right)^2 = (n - 1)S_x^2$
* $S_{yy} = \sum_{i=1}^{n} (y_i - \overline{y})^2 = \sum_{i=1}^{n} y_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} y_i\right)^2 = (n - 1)S_y^2$
* $S_{xy} = \sum_{i=1}^{n} (x_i - \overline{x})(y_i - \overline{y}) = \sum_{i=1}^{n} x_i y_i - n \overline{x}\overline{y}$

---

# Bài 14: KHOẢNG TIN CẬY CHO HỆ SỐ ĐƯỜNG HỒI QUY - DỰ BÁO

*(Trong các công thức dưới đây, $t_{\alpha/2}$ tra **Bảng A.4** thỏa mãn $P(T > t_{\alpha/2}) = \alpha/2$ với bậc tự do $v = n - 2$).*

## 14.1. Khoảng tin cậy cho các hệ số của đường hồi quy
1. **Khoảng tin cậy $(1 - \alpha)100\%$ cho hệ số góc $\beta$:**
   $$b - \frac{t_{\alpha/2} s}{\sqrt{S_{xx}}} < \beta < b + \frac{t_{\alpha/2} s}{\sqrt{S_{xx}}}$$
2. **Khoảng tin cậy $(1 - \alpha)100\%$ cho hệ số tự do $\alpha$:**
   $$a - \frac{t_{\alpha/2} s \sqrt{\sum_{i=1}^{n} x_i^2}}{\sqrt{n S_{xx}}} < \alpha < a + \frac{t_{\alpha/2} s \sqrt{\sum_{i=1}^{n} x_i^2}}{\sqrt{n S_{xx}}}$$

---

## 14.2. Dự đoán dựa vào đường hồi quy
Khi $X = x_0$, ước lượng điểm cho giá trị trung bình của $Y$ là $\hat{y}_0 = \hat{y}(x_0) = a + bx_0$.

1. **Khoảng tin cậy $(1 - \alpha)100\%$ đối với giá trị trung bình $\mu_{Y|x_0}$:**
   $$\hat{y}_0 - t_{\alpha/2} s \sqrt{\frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}} < \mu_{Y|x_0} < \hat{y}_0 + t_{\alpha/2} s \sqrt{\frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}}$$
2. **Khoảng dự đoán $(1 - \alpha)100\%$ cho một giá trị cụ thể $y_0$ của biến $Y$:**
   $$\hat{y}_0 - t_{\alpha/2} s \sqrt{1 + \frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}} < y_0 < \hat{y}_0 + t_{\alpha/2} s \sqrt{1 + \frac{1}{n} + \frac{(x_0 - \overline{x})^2}{S_{xx}}}$$
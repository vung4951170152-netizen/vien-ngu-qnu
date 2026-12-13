// File dữ liệu môn học: Vật lý 1 (1020162) — Biên soạn: Viễn Ngư (Nguyễn Bền Vững)
// Tải file này lên GitHub cùng thư mục với index.html
// Thêm vào <head> của index.html: <script src="vat-ly-1.js"></script>

window.ALL_SUBJECTS = window.ALL_SUBJECTS || [];
window.ALL_SUBJECTS.push({
  id: "vat-ly-1",
  name: "Vật lý 1 (1020162)",
  code: "1020162 • 02 Tín chỉ (28 LT + 04 TL) • QNU",
  description: "Cơ học chất điểm, Nhiệt động lực học, Trường tĩnh điện & Dòng điện một chiều. Đánh giá: 40% Quá trình (10% CC + 10% BT + 20% GK) + 60% Cuối kỳ tự luận.",

  // ========================================================================
  // TAB 1: TRA CỨU CÔNG THỨC, LÝ THUYẾT TRỌNG TÂM & 20 BÀI TẬP ÔN TẬP
  // ========================================================================
  formulas: [
    {
      title: "[0] Thông tin học phần & Chuẩn đầu ra (CLO1 – CLO4)",
      latex: String.raw`$$\text{Điểm HP} = 0{,}1\cdot\text{CC} + 0{,}1\cdot\text{BT} + 0{,}2\cdot\text{GK} + 0{,}6\cdot\text{CK}$$`,
      note: String.raw`Tài liệu chính: Vật lý đại cương Tập I & II (Lương Duyên Bình). CLO1: Trình bày khái niệm/định luật; CLO2: Giải bài tập Cơ–Nhiệt–Điện; CLO3: Giải thích vấn đề chuyên môn; CLO4: Tự học & chuyên cần.`
    },
    {
      title: "[1] Động học chất điểm: Vận tốc, Gia tốc tiếp tuyến & Pháp tuyến",
      latex: String.raw`$$\vec{v} = \frac{d\vec{r}}{dt}, \quad \vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2} = \vec{a}_t + \vec{a}_n$$
$$a_t = \frac{dv}{dt}, \quad a_n = \frac{v^2}{R}, \quad a = \sqrt{a_t^2 + a_n^2}$$`,
      note: String.raw`Gia tốc tiếp tuyến $a_t$ đặc trưng cho sự thay đổi độ lớn vận tốc; gia tốc pháp tuyến $a_n$ đặc trưng cho sự thay đổi phương vận tốc.`
    },
    {
      title: "[1] Chuyển động tròn & Chuyển động ném xiên",
      latex: String.raw`$$\omega = \frac{d\theta}{dt}, \quad \beta = \frac{d\omega}{dt}, \quad v = \omega R, \quad a_t = \beta R, \quad a_n = \omega^2 R$$
$$\text{Ném xiên: } x = v_0 \cos\alpha \cdot t, \quad y = v_0 \sin\alpha \cdot t - \frac{1}{2}gt^2$$`,
      note: String.raw`Chuyển động ném xiên (bỏ qua sức cản không khí) được phân tích theo 2 trục độc lập: $Ox$ thẳng đều và $Oy$ biến đổi đều.`
    },
    {
      title: "[2] Định luật Newton, Ma sát, Động lượng & Xung lượng của lực",
      latex: String.raw`$$\vec{F}_{hl} = m\vec{a}, \quad F_{ms} = \mu N$$
$$\frac{d\vec{p}}{dt} = \vec{F} \; (\vec{p} = m\vec{v}), \quad \Delta\vec{p} = \vec{p}_2 - \vec{p}_1 = \int_{t_1}^{t_2} \vec{F}\,dt = \vec{F}_{tb}\Delta t$$`,
      note: String.raw`Hệ cô lập ($\sum \vec{F}_{\text{ngoại}} = \vec{0}$): $\sum m_i\vec{v}_i = \text{const}$. Kéo dài thời gian va chạm $\Delta t$ giúp giảm lực xung kích $\vec{F}_{tb}$ (nguyên lý vùng biến dạng đầu xe).`
    },
    {
      title: "[2] Công, Công suất, Định lý Động năng & Bảo toàn Cơ năng",
      latex: String.raw`$$A = \int_{(1)}^{(2)} \vec{F}\cdot d\vec{r} = \int_{(1)}^{(2)} F\cos\alpha\,ds, \quad P = \frac{dA}{dt} = \vec{F}\cdot\vec{v}$$
$$\Delta W_{\text{đ}} = W_{\text{đ}2} - W_{\text{đ}1} = \sum A_{\text{ngoại lực}} \; \left(W_{\text{đ}} = \frac{1}{2}mv^2\right)$$
$$W = W_{\text{đ}} + W_t = \text{const} \text{ (chỉ có lực thế)}; \quad \Delta W = A_{\text{lực không thế}}$$`,
      note: String.raw`Khi có lực ma sát hoặc lực cản sinh công, độ biến thiên cơ năng $\Delta W$ bằng công của các lực không thế ($A_{\text{lực không thế}} \lt 0$).`
    },
    {
      title: "[2] Bài toán va chạm 1D (Đàn hồi xuyên tâm & Va chạm mềm)",
      latex: String.raw`$$\text{Đàn hồi: } v_1' = \frac{(m_1-m_2)v_1 + 2m_2v_2}{m_1+m_2}, \quad v_2' = \frac{(m_2-m_1)v_2 + 2m_1v_1}{m_1+m_2}$$
$$\text{Mềm: } v' = \frac{m_1v_1 + m_2v_2}{m_1+m_2}, \quad Q = \frac{1}{2}\frac{m_1m_2}{m_1+m_2}(v_1 - v_2)^2$$`,
      note: String.raw`Va chạm đàn hồi bảo toàn cả động lượng và động năng; va chạm mềm chỉ bảo toàn động lượng (một phần cơ năng chuyển thành nhiệt $Q$).`
    },
    {
      title: "[3] Khí lý tưởng, Nội năng & Nguyên lý I Nhiệt động lực học",
      latex: String.raw`$$pV = nRT = \frac{m}{\mu}RT \; (R = 8{,}31\text{ J/mol}\cdot\text{K}), \quad U = n\frac{i}{2}RT \implies \Delta U = n\frac{i}{2}R\Delta T$$
$$\Delta U = Q - A \quad (\text{với } Q \gt 0 \text{ hệ nhận nhiệt}, \; A \gt 0 \text{ hệ sinh công})$$`,
      note: String.raw`Bậc tự do: $i=3$ (đơn nguyên tử), $i=5$ (lưỡng nguyên tử), $i=6$ (đa nguyên tử). Lưu ý quy ước trong đề cương ôn tập: $A$ là công hệ sinh ra (nên $\Delta U = Q - A$; nếu viết theo giáo trình $\Delta U = A_{\text{nhận}} + Q$ thì $A_{\text{nhận}} = -A$).`
    },
    {
      title: "[3] 4 quá trình cân bằng của khí lý tưởng (với A là công hệ sinh ra)",
      latex: String.raw`$$\text{Đẳng tích } (V = \text{const}): A = 0, \quad Q = \Delta U = nC_V\Delta T \; \left(C_V = \frac{i}{2}R\right)$$
$$\text{Đẳng áp } (p = \text{const}): A = p(V_2 - V_1) = nR\Delta T, \quad Q = nC_p\Delta T \; (C_p = C_V + R)$$
$$\text{Đẳng nhiệt } (T = \text{const}): \Delta U = 0, \quad Q = A = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{p_1}{p_2}$$
$$\text{Đoạn nhiệt } (Q = 0): pV^\gamma = \text{const} \; \left(\gamma = \frac{C_p}{C_V}\right), \quad A = -\Delta U$$`,
      note: String.raw`Với quá trình đoạn nhiệt còn có $TV^{\gamma-1} = \text{const}$ và $p^{1-\gamma}T^\gamma = \text{const}$.`
    },
    {
      title: "[3] Nguyên lý II Nhiệt động lực học, Carnot & Máy lạnh",
      latex: String.raw`$$\text{Hiệu suất động cơ nhiệt: } H = \frac{A}{Q_1} = 1 - \frac{|Q_2|}{Q_1} \lt H_C = 1 - \frac{T_2}{T_1}$$
$$\text{Hệ số làm lạnh Carnot ngược: } \varepsilon = \frac{|Q_2|}{A} = \frac{T_2}{T_1 - T_2}$$`,
      note: String.raw`Nhiệt độ $T_1$ (nguồn nóng), $T_2$ (nguồn lạnh) bắt buộc tính bằng Kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273$.`
    },
    {
      title: "[4] Trường tĩnh điện: Coulomb, Định lý O–G & Liên hệ E và V",
      latex: String.raw`$$\vec{F}_{12} = \frac{1}{4\pi\varepsilon_0\varepsilon}\frac{q_1 q_2}{r^2}\frac{\vec{r}_{12}}{r} \; \left(k = \frac{1}{4\pi\varepsilon_0} = 9\cdot 10^9\text{ N}\cdot\text{m}^2/\text{C}^2\right)$$
$$\oint_S \vec{D}\cdot d\vec{S} = \sum q_i, \quad \vec{E} = -\overrightarrow{\operatorname{grad}}\,V = -\left(\frac{\partial V}{\partial x}\vec{i} + \frac{\partial V}{\partial y}\vec{j} + \frac{\partial V}{\partial z}\vec{k}\right)$$`,
      note: String.raw`Vectơ $\vec{E}$ luôn vuông góc mặt đẳng thế và hướng theo chiều giảm nhanh nhất của điện thế $V$. Công lực tĩnh điện: $A_{MN} = q(V_M - V_N)$.`
    },
    {
      title: "[4] Dòng điện 1 chiều: Ohm toàn mạch, Cực trị công suất & Kirchhoff",
      latex: String.raw`$$I = \frac{\xi}{R + r}, \quad U = \xi - Ir = IR, \quad P = I^2R = \frac{\xi^2 R}{(R+r)^2}$$
$$R = r \implies P_{\max} = \frac{\xi^2}{4r}, \quad H = \frac{U}{\xi} = \frac{R}{R+r} = 50\%$$
$$I_{AB} = \frac{V_A - V_B + \sum \xi_{AB}}{\sum R_{AB}}; \quad \sum I_{\text{vào}} = \sum I_{\text{ra}}; \quad \sum I_k R_k = \sum \xi_k$$`,
      note: String.raw`Đoạn mạch chứa nguồn đi từ $A \to B$: gặp cực âm trước lấy $+\xi$ (máy phát), gặp cực dương trước lấy $-\xi$ (máy thu/acquy đang nạp điện).`
    },
    {
      title: "[Ôn tập] Tóm tắt hệ thống 20 bài tập trọng tâm theo 4 Chuyên đề",
      latex: String.raw`$$\text{CĐ1 (B1–4): Động học } x(t), \text{ ném ngang/xiên, quay tròn } \omega, \beta, a_t, a_n$$
$$\text{CĐ2 (B5–10): Kéo vật } F\cos\alpha, \text{ xung kích } F_{tb}\Delta t, \text{ va chạm mềm/đàn hồi, lò xo}$$
$$\text{CĐ3 (B11–15): Động cơ nhiệt, chu trình khí } p\text{–}V, \text{ nén đoạn nhiệt, máy lạnh Carnot}$$
$$\text{CĐ4 (B16–20): Điện trường } E=0, \vec{E}=-\nabla V, P_{\max}\; (R_1R_2=r^2), \text{ acquy song song, cầu Kirchhoff}$$`,
      note: String.raw`Các câu trắc nghiệm ở Tab 3 được xây dựng bám sát các con số và dạng toán thực tế trong 20 bài tập này để bạn luyện thi hiệu quả.`
    }
  ],

  // ========================================================================
  // TAB 2: 18 FLASHCARDS TRỌNG TÂM
  // ========================================================================
  flashcards: [
    {
      front: String.raw`Ý nghĩa vật lý của gia tốc tiếp tuyến $a_t$ và gia tốc pháp tuyến $a_n$?`,
      back: String.raw`$a_t = \frac{dv}{dt}$ đặc trưng cho sự thay đổi <strong>độ lớn</strong> vận tốc.<br>$a_n = \frac{v^2}{R}$ đặc trưng cho sự thay đổi <strong>phương</strong> vận tốc.`
    },
    {
      front: String.raw`Công thức liên hệ giữa các đại lượng dài ($v, a_t, a_n$) và đại lượng góc ($\omega, \beta$) trong chuyển động tròn bán kính $R$?`,
      back: String.raw`$$v = \omega R, \quad a_t = \beta R, \quad a_n = \omega^2 R$$`
    },
    {
      front: String.raw`Vì sao thiết kế vùng biến dạng (crumple zone) ở đầu xe ô tô lại giảm chấn thương khi va chạm?`,
      back: String.raw`Theo định lý động lượng $\vec{F}_{tb}\Delta t = \Delta \vec{p}$: vùng biến dạng giúp <strong>kéo dài thời gian va chạm $\Delta t$</strong>, từ đó làm giảm đáng kể lực xung kích trung bình $\vec{F}_{tb}$ tác dụng lên xe.`
    },
    {
      front: String.raw`Công thức độ cao cực đại và điều kiện bảo toàn cơ năng khi có lực ma sát?`,
      back: String.raw`Chỉ có lực thế: $W = W_{\text{đ}} + W_t = \text{const}$.<br>Có lực không thế (ma sát): $\Delta W = A_{\text{lực không thế}} \lt 0$.`
    },
    {
      front: String.raw`Công thức vận tốc sau va chạm đàn hồi xuyên tâm giữa 2 vật $m_1, m_2$?`,
      back: String.raw`$$v_1' = \frac{(m_1-m_2)v_1 + 2m_2v_2}{m_1+m_2}, \quad v_2' = \frac{(m_2-m_1)v_2 + 2m_1v_1}{m_1+m_2}$$`
    },
    {
      front: String.raw`Công thức nội năng $U$ của khí lý tưởng và giá trị bậc tự do $i$?`,
      back: String.raw`$$U = n\frac{i}{2}RT \implies \Delta U = n\frac{i}{2}R\Delta T$$<br>$i=3$ (đơn ng.tử), $i=5$ (lưỡng ng.tử), $i=6$ (đa ng.tử).`
    },
    {
      front: String.raw`Biểu thức Nguyên lý I NĐLH với quy ước $A \gt 0$ là công hệ sinh ra?`,
      back: String.raw`$$\Delta U = Q - A$$<br>($Q \gt 0$: hệ nhận nhiệt; $A \gt 0$: hệ sinh công; trong đó $A = \int p\,dV$).`
    },
    {
      front: String.raw`Nhiệt dung mol $C_V, C_p$ và hệ số đoạn nhiệt $\gamma$ của khí lý tưởng?`,
      back: String.raw`$$C_V = \frac{i}{2}R, \quad C_p = C_V + R = \frac{i+2}{2}R, \quad \gamma = \frac{C_p}{C_V} = \frac{i+2}{i}$$`
    },
    {
      front: String.raw`Trong động cơ Diesel, tại sao không khí nén với tỉ số nén rất lớn mà không cần bugi đánh lửa?`,
      back: String.raw`Quá trình nén diễn ra rất nhanh gần như <strong>đoạn nhiệt</strong> ($Q = 0$), công nén làm tăng mạnh nội năng $\Delta U = -A_{\text{sinh}} \gt 0$, đẩy nhiệt độ không khí vượt điểm tự bốc cháy của dầu Diesel.`
    },
    {
      front: String.raw`Hiệu suất cực đại của động cơ nhiệt Carnot và hệ số làm lạnh $\varepsilon$ của máy lạnh Carnot?`,
      back: String.raw`Động cơ nhiệt: $H_C = 1 - \frac{T_2}{T_1}$<br>Máy lạnh Carnot: $\varepsilon = \frac{|Q_2|}{A} = \frac{T_2}{T_1 - T_2}$ ($T$ tính bằng Kelvin).`
    },
    {
      front: String.raw`Công thức liên hệ giữa vectơ cường độ điện trường $\vec{E}$ và điện thế $V$?`,
      back: String.raw`$$\vec{E} = -\overrightarrow{\operatorname{grad}}\,V = -\left(\frac{\partial V}{\partial x}\vec{i} + \frac{\partial V}{\partial y}\vec{j} + \frac{\partial V}{\partial z}\vec{k}\right)$$<br>Ý nghĩa: $\vec{E}$ luôn hướng theo chiều giảm nhanh nhất của $V$.`
    },
    {
      front: String.raw`Công của lực điện trường khi di chuyển điện tích $q$ từ $M$ đến $N$ (và ra vô cùng)?`,
      back: String.raw`$$A_{MN} = q(V_M - V_N)$$<br>Nếu ra vô cùng ($V_\infty = 0$): $A_{M\infty} = q V_M$.`
    },
    {
      front: String.raw`Công suất cực đại mạch ngoài $P_{\max}$ đạt được khi nào và hiệu suất nguồn lúc đó?`,
      back: String.raw`Đạt cực đại khi $R = r$:<br>$$P_{\max} = \frac{\xi^2}{4r}, \quad H = \frac{R}{R+r} = 50\%$$`
    },
    {
      front: String.raw`Nếu có hai giá trị điện trở $R_1, R_2$ cho cùng một công suất tiêu thụ $P$ mạch ngoài thì $R_1$ và $R_2$ liên hệ với $r$ thế nào?`,
      back: String.raw`$$R_1 \cdot R_2 = r^2$$<br>(Theo định lý Vi-ét từ phương trình $R^2 + (2r - \frac{\xi^2}{P})R + r^2 = 0$).`
    },
    {
      front: String.raw`Tại sao lưới điện công nghiệp luôn thiết kế điện trở trong nguồn $r \ll R_{\text{tải}}$ thay vì chọn $R = r$?`,
      back: String.raw`Vì khi $R = r$, hiệu suất chỉ đạt $50\%$ (mất một nửa năng lượng tỏa nhiệt vô ích ngay tại nguồn). Thiết kế $r \ll R$ giúp hiệu suất truyền tải $H = \frac{R}{R+r}$ tiến gần $100\%$.`
    },
    {
      front: String.raw`Quy ước dấu suất điện động trong định luật Ohm đoạn mạch chứa nguồn $I_{AB} = \frac{V_A - V_B + \sum \xi_{AB}}{\sum R_{AB}}$?`,
      back: String.raw`Đi theo chiều từ $A \to B$:<br>• Gặp cực <strong>âm</strong> trước $\implies +\xi$ (nguồn phát điện)<br>• Gặp cực <strong>dương</strong> trước $\implies -\xi$ (nguồn thu / nạp điện).`
    },
    {
      front: String.raw`Điều kiện cân bằng của mạch cầu điện trở gồm $R_1 (AC), R_2 (CB), R_3 (AD), R_4 (DB)$ và điện trở chéo $R_5 (CD)$?`,
      back: String.raw`$$R_1 R_4 = R_2 R_3 \iff I_5 = 0$$<br>Khi đó có thể bỏ nhánh $R_5$ để tính $R_{\text{ngoài}} = (R_1+R_2) \parallel (R_3+R_4)$.`
    },
    {
      front: String.raw`Cơ cấu tính điểm tổng kết học phần Vật lý 1 (1020162) tại ĐH Quy Nhơn?`,
      back: String.raw`Quá trình <strong>40%</strong> (Chuyên cần 10% + Bài tập 10% + Giữa kỳ 20%) + Cuối kỳ Tự luận <strong>60%</strong>.`
    }
  ],

  // ========================================================================
  // TAB 3: 15 CÂU TRẮC NGHIỆM BÁM SÁT 20 BÀI TẬP ÔN TẬP
  // ========================================================================
  quizzes: [
    {
      question: String.raw`(Bài 1) Một ô tô thử nghiệm chuyển động thẳng có phương trình $x(t) = 2t^3 - 9t^2 + 12t + 5$ (m, s). Xe đổi chiều chuyển động tại các thời điểm nào?`,
      options: [
        String.raw`$t = 1\text{ s}$ và $t = 2\text{ s}$`,
        String.raw`$t = 1{,}5\text{ s}$`,
        String.raw`$t = 0\text{ s}$ và $t = 3\text{ s}$`,
        String.raw`$t = 2\text{ s}$ và $t = 3\text{ s}$`
      ],
      answer: 0,
      explanation: String.raw`Ta có $v(t) = x'(t) = 6t^2 - 18t + 12 = 6(t-1)(t-2)$. $v(t) = 0$ đổi dấu tại $t = 1\text{ s}$ và $t = 2\text{ s}$.`
    },
    {
      question: String.raw`(Bài 2) Máy bay bay ngang ở độ cao $h = 500\text{ m}$ với tốc độ $v_0 = 540\text{ km/h}$ thả hàng tiếp tế ($g = 10\text{ m/s}^2$, bỏ qua cản). Phải thả cách mục tiêu bao nhiêu mét theo phương ngang?`,
      options: [
        String.raw`$750\text{ m}$`,
        String.raw`$1500\text{ m}$`,
        String.raw`$5400\text{ m}$`,
        String.raw`$1000\text{ m}$`
      ],
      answer: 1,
      explanation: String.raw`Đổi $v_0 = 540 / 3{,}6 = 150\text{ m/s}$. Thời gian rơi $t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{1000}{10}} = 10\text{ s}$. Khoảng cách ngang $L = v_0 t = 150 \times 10 = 1500\text{ m}$.`
    },
    {
      question: String.raw`(Bài 3) Một đĩa mài bán kính $R = 20\text{ cm}$ bắt đầu quay nhanh dần đều từ nghỉ, sau $10\text{ s}$ đạt tốc độ $1200\text{ vòng/phút}$. Gia tốc góc $\beta$ của đĩa là:`,
      options: [
        String.raw`$2\pi\text{ rad/s}^2$`,
        String.raw`$4\pi\text{ rad/s}^2$`,
        String.raw`$120\text{ rad/s}^2$`,
        String.raw`$20\pi\text{ rad/s}^2$`
      ],
      answer: 1,
      explanation: String.raw`Tốc độ $1200\text{ vòng/phút} = 20\text{ vòng/s} \implies \omega = 2\pi \cdot 20 = 40\pi\text{ rad/s}$. Vậy $\beta = \frac{\omega - 0}{t} = \frac{40\pi}{10} = 4\pi\text{ rad/s}^2$.`
    },
    {
      question: String.raw`(Bài 6) Trong thử nghiệm crash-test, ô tô $m = 1200\text{ kg}$ chạy $v = 72\text{ km/h}$ đâm tường dừng hẳn trong thời gian $\Delta t_1 = 0{,}12\text{ s}$. Độ lớn lực xung kích trung bình lên xe là:`,
      options: [
        String.raw`$20\,000\text{ N}$`,
        String.raw`$200\,000\text{ N}$`,
        String.raw`$720\,000\text{ N}$`,
        String.raw`$1\,600\,000\text{ N}$`
      ],
      answer: 1,
      explanation: String.raw`Đổi $v = 72/3{,}6 = 20\text{ m/s}$. Theo định lý động lượng: $F_{tb} = \frac{mv}{\Delta t_1} = \frac{1200 \times 20}{0{,}12} = 200\,000\text{ N}$.`
    },
    {
      question: String.raw`(Bài 7) Con lắc đơn $m_1 = 0{,}4\text{ kg}$, $l = 1{,}25\text{ m}$ kéo lệch góc $\alpha_0 = 60^\circ$ rồi thả nhẹ ($g = 10\text{ m/s}^2$). Lực căng dây treo ngay trước lúc tới vị trí cân bằng thấp nhất là:`,
      options: [
        String.raw`$4\text{ N}$`,
        String.raw`$6\text{ N}$`,
        String.raw`$8\text{ N}$`,
        String.raw`$10\text{ N}$`
      ],
      answer: 2,
      explanation: String.raw`Tại VTCB: $v_1^2 = 2gl(1 - \cos 60^\circ) = gl \implies T = m_1 g + \frac{m_1 v_1^2}{l} = 2m_1 g = 2 \times 0{,}4 \times 10 = 8\text{ N}$.`
    },
    {
      question: String.raw`(Bài 8) Viên đạn $m_1 = 20\text{ g}$ bay ngang $v_1 = 400\text{ m/s}$ va chạm hoàn toàn đàn hồi xuyên tâm với khối thép $m_2 = 1{,}98\text{ kg}$ đứng yên. Vận tốc khối thép ngay sau va chạm là:`,
      options: [
        String.raw`$4\text{ m/s}$`,
        String.raw`$8\text{ m/s}$`,
        String.raw`$3{,}96\text{ m/s}$`,
        String.raw`$16\text{ m/s}$`
      ],
      answer: 1,
      explanation: String.raw`Áp dụng công thức va chạm đàn hồi ($v_2 = 0$): $v_2' = \frac{2m_1 v_1}{m_1 + m_2} = \frac{2 \times 0{,}02 \times 400}{0{,}02 + 1{,}98} = \frac{16}{2} = 8\text{ m/s}$.`
    },
    {
      question: String.raw`(Bài 9) Vật $m = 0{,}5\text{ kg}$ rơi tự do từ độ cao $h = 0{,}45\text{ m}$ xuống đĩa cân gắn lò xo $k = 100\text{ N/m}$ ($g = 10\text{ m/s}^2$). Vận tốc của vật ngay trước khi chạm đĩa cân và khi đạt vận tốc cực đại tương ứng gần bằng:`,
      options: [
        String.raw`$3{,}00\text{ m/s}$ và $3{,}08\text{ m/s}$`,
        String.raw`$4{,}50\text{ m/s}$ và $4{,}50\text{ m/s}$`,
        String.raw`$3{,}00\text{ m/s}$ và $3{,}00\text{ m/s}$`,
        String.raw`$2{,}12\text{ m/s}$ và $2{,}50\text{ m/s}$`
      ],
      answer: 0,
      explanation: String.raw`Ngay trước chạm đĩa: $v = \sqrt{2gh} = \sqrt{2\cdot 10\cdot 0{,}45} = 3\text{ m/s}$. Vận tốc cực đại tại vị trí cân bằng $\Delta l_0 = \frac{mg}{k} = 0{,}05\text{ m}$: từ bảo toàn cơ năng $\frac{1}{2}mv_{\max}^2 = mg(h + \Delta l_0) - \frac{1}{2}k\Delta l_0^2 \implies v_{\max} = \sqrt{9{,}5} \approx 3{,}08\text{ m/s}$.`
    },
    {
      question: String.raw`(Bài 11) Một nhóm thiết kế động cơ nhiệt chạy giữa nguồn nóng $t_1 = 100^\circ\text{C}$ và nguồn lạnh $t_2 = 25^\circ\text{C}$, tuyên bố nhận $Q_1 = 2000\text{ J}$ và sinh công $500\text{ J}$. Đánh giá nào đúng?`,
      options: [
        String.raw`Khả thi vì hiệu suất $25\%$ nhỏ hơn $75\%$`,
        String.raw`Không khả thi vì hiệu suất $25\%$ vượt quá hiệu suất Carnot cực đại ($\approx 20{,}1\%$)`,
        String.raw`Khả thi nếu dùng khí lý tưởng đơn nguyên tử`,
        String.raw`Không khả thi vì $Q_1$ quá nhỏ`
      ],
      answer: 1,
      explanation: String.raw`Hiệu suất tuyên bố $H = \frac{500}{2000} = 25\%$. Hiệu suất Carnot cực đại $H_C = 1 - \frac{25+273}{100+273} = 1 - \frac{298}{373} \approx 20{,}1\%$. Vì $H \gt H_C$ nên vi phạm Nguyên lý II.`
    },
    {
      question: String.raw`(Bài 14) Nén đoạn nhiệt khối khí lưỡng nguyên tử ($\gamma = 1{,}4$) từ $V_1 = 10\text{ lít}, p_1 = 10^5\text{ Pa}$ xuống còn $V_2 = 2\text{ lít}$. Áp suất $p_2$ sau khi nén bằng:`,
      options: [
        String.raw`$5 \times 10^5\text{ Pa}$`,
        String.raw`$7{,}5 \times 10^5\text{ Pa}$`,
        String.raw`$9{,}52 \times 10^5\text{ Pa}$`,
        String.raw`$12{,}5 \times 10^5\text{ Pa}$`
      ],
      answer: 2,
      explanation: String.raw`Áp dụng $p_1 V_1^\gamma = p_2 V_2^\gamma \implies p_2 = p_1\left(\frac{V_1}{V_2}\right)^{1{,}4} = 10^5 \cdot 5^{1{,}4} \approx 9{,}52 \times 10^5\text{ Pa}$.`
    },
    {
      question: String.raw`(Bài 15) Một máy lạnh Carnot ngược lấy nhiệt từ ngăn đá $t_2 = -13^\circ\text{C}$ và nhả nhiệt ra phòng $t_1 = 27^\circ\text{C}$. Hệ số làm lạnh $\varepsilon$ của máy là:`,
      options: [
        String.raw`$0{,}13$`,
        String.raw`$6{,}5$`,
        String.raw`$7{,}5$`,
        String.raw`$1{,}92$`
      ],
      answer: 1,
      explanation: String.raw`$T_2 = -13 + 273 = 260\text{ K}$, $T_1 = 27 + 273 = 300\text{ K}$. Hệ số làm lạnh $\varepsilon = \frac{T_2}{T_1 - T_2} = \frac{260}{300 - 260} = 6{,}5$.`
    },
    {
      question: String.raw`(Bài 16) Hai điện tích $q_1 = +4\cdot 10^{-8}\text{ C}$ tại $A$ và $q_2 = -9\cdot 10^{-8}\text{ C}$ tại $B$ cách nhau $AB = 10\text{ cm}$ trong chân không. Vị trí điểm $M$ trên đường thẳng $AB$ có $\vec{E}_M = \vec{0}$ nằm ở:`,
      options: [
        String.raw`Trong đoạn $AB$, cách $A$ $4\text{ cm}$`,
        String.raw`Ngoài đoạn $AB$ về phía $A$, cách $A$ $20\text{ cm}$`,
        String.raw`Ngoài đoạn $AB$ về phía $B$, cách $B$ $20\text{ cm}$`,
        String.raw`Trung điểm đoạn $AB$`
      ],
      answer: 1,
      explanation: String.raw`Vì $q_1, q_2$ trái dấu và $|q_1| \lt |q_2|$ nên $M$ nằm ngoài đoạn $AB$ về phía $A$. Từ $\frac{|q_1|}{r_1^2} = \frac{|q_2|}{(r_1 + 10)^2} \implies \frac{2}{r_1} = \frac{3}{r_1 + 10} \implies r_1 = 20\text{ cm}$.`
    },
    {
      question: String.raw`(Bài 17) Cho điện thế $V(x,y,z) = 3x^2 - 4xy + 2z^2$ (V). Độ lớn cường độ điện trường tại điểm $M(1; -2; 1)$ bằng:`,
      options: [
        String.raw`$\sqrt{228} \approx 15{,}1\text{ V/m}$`,
        String.raw`$\sqrt{68} \approx 8{,}25\text{ V/m}$`,
        String.raw`$14\text{ V/m}$`,
        String.raw`$22\text{ V/m}$`
      ],
      answer: 0,
      explanation: String.raw`$\vec{E} = -\nabla V = (-6x + 4y; \; 4x; \; -4z)$. Tại $M(1; -2; 1)$: $\vec{E} = (-14; 4; -4)\text{ V/m} \implies E = \sqrt{(-14)^2 + 4^2 + (-4)^2} = \sqrt{228} \approx 15{,}1\text{ V/m}$.`
    },
    {
      question: String.raw`(Bài 18) Pin nhiên liệu $\xi = 24\text{ V}, r = 3\,\Omega$ nối biến trở $R$. Với hai giá trị $R_1 \neq R_2$ cùng cho công suất tiêu thụ mạch ngoài $P = 36\text{ W}$, tích $R_1 R_2$ bằng:`,
      options: [
        String.raw`$3\,\Omega^2$`,
        String.raw`$6\,\Omega^2$`,
        String.raw`$9\,\Omega^2$`,
        String.raw`$12\,\Omega^2$`
      ],
      answer: 2,
      explanation: String.raw`Phương trình $R^2 + \left(2r - \frac{\xi^2}{P}\right)R + r^2 = 0$ có hai nghiệm thỏa mãn hệ thức Vi-ét $R_1 R_2 = r^2 = 3^2 = 9\,\Omega^2$.`
    },
    {
      question: String.raw`(Bài 19) Máy phát $\xi_1 = 48\text{ V}, r_1 = 0{,}4\,\Omega$ mắc song song tổ acquy $\xi_2 = 42\text{ V}, r_2 = 0{,}2\,\Omega$ cấp điện cho tải $R$. Giá trị $R_0$ để tổ acquy ở trạng thái "thả nổi" (không nạp, không phát) là:`,
      options: [
        String.raw`$2{,}8\,\Omega$`,
        String.raw`$4{,}2\,\Omega$`,
        String.raw`$1{,}4\,\Omega$`,
        String.raw`$3{,}2\,\Omega$`
      ],
      answer: 0,
      explanation: String.raw`Khi acquy thả nổi ($I_2 = 0$), hiệu điện thế mạch ngoài $U = \xi_2 = 42\text{ V}$. Dòng máy phát $I_1 = \frac{48 - 42}{0{,}4} = 15\text{ A} = I_R \implies R_0 = \frac{42}{15} = 2{,}8\,\Omega$.`
    },
    {
      question: String.raw`(Bài 20) Cho mạch cầu gồm $R_1 = 2\,\Omega\;(AC)$, $R_2 = 4\,\Omega\;(CB)$, $R_3 = 3\,\Omega\;(AD)$, $R_4 = 6\,\Omega\;(DB)$ và $R_5 = 5\,\Omega\;(CD)$ mắc vào nguồn $\xi = 15\text{ V}, r = 1\,\Omega$. Cường độ dòng qua $R_5$ và qua mạch chính là:`,
      options: [
        String.raw`$I_5 = 1\text{ A}$ và $I = 3{,}0\text{ A}$`,
        String.raw`$I_5 = 0\text{ A}$ và $I \approx 3{,}26\text{ A}$`,
        String.raw`$I_5 = 0\text{ A}$ và $I = 4{,}17\text{ A}$`,
        String.raw`$I_5 = 0{,}5\text{ A}$ và $I \approx 3{,}26\text{ A}$`
      ],
      answer: 1,
      explanation: String.raw`Kiểm tra cầu: $R_1 R_4 = 2 \times 6 = 12 = R_2 R_3 \implies$ cầu cân bằng nên $I_5 = 0\text{ A}$. Điện trở ngoài $R_{AB} = \frac{6 \times 9}{6 + 9} = 3{,}6\,\Omega \implies I = \frac{15}{3{,}6 + 1} = \frac{15}{4{,}6} \approx 3{,}26\text{ A}$.`
    }
  ]
});

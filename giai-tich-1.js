// File dữ liệu môn học: Giải tích 1 — Biên soạn: Viễn Ngư (Nguyễn Bền Vững)
// Tải file này lên GitHub cùng thư mục với index.html
// Thêm vào <head> của index.html: <script src="giai-tich-1.js"></script>

window.ALL_SUBJECTS = window.ALL_SUBJECTS || [];
window.ALL_SUBJECTS.push({
  id: "giai-tich-1",
  name: "Giải tích 1",
  code: "Toán cao cấp • Đạo hàm – Nguyên hàm – Tích phân",
  description: "Hệ thống đầy đủ công thức Đạo hàm – Vi phân, Nguyên hàm, Tích phân xác định, Tích phân suy rộng và Ứng dụng hình học.",

  // ========================================================================
  // TAB 1: TRA CỨU CÔNG THỨC, ĐỊNH LÝ & ĐIỀU KIỆN ĐẦY ĐỦ
  // ========================================================================
  formulas: [
    // --- 1. Đạo hàm và Vi phân ---
    {
      title: "[1.1] Đạo hàm hàm lũy thừa, mũ, logarit & lượng giác hyperbol",
      latex: String.raw`$$(C)' = 0, \quad (x^\alpha)' = \alpha x^{\alpha-1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}} \; (x \gt 0), \quad \left(\frac{1}{x}\right)' = -\frac{1}{x^2} \; (x \neq 0)$$
$$(e^x)' = e^x, \quad (a^x)' = a^x \ln a \; (a \gt 0, a \neq 1)$$
$$(\ln |x|)' = \frac{1}{x}, \quad (\log_a |x|)' = \frac{1}{x \ln a} \; (a \gt 0, a \neq 1)$$
$$(\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x$$`,
      note: String.raw`Nhớ kỹ điều kiện xác định của căn thức ($x \gt 0$), phân thức ($x \neq 0$) và cơ số logarit/mũ ($a \gt 0, a \neq 1$).`
    },
    {
      title: "[1.1] Đạo hàm hàm lượng giác & lượng giác ngược",
      latex: String.raw`$$(\sin x)' = \cos x, \quad (\cos x)' = -\sin x$$
$$(\tan x)' = \frac{1}{\cos^2 x} = 1 + \tan^2 x, \quad (\cot x)' = -\frac{1}{\sin^2 x} = -(1 + \cot^2 x)$$
$$(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad (\arccos x)' = -\frac{1}{\sqrt{1 - x^2}} \; (|x| \lt 1)$$
$$(\arctan x)' = \frac{1}{1 + x^2}, \quad (\operatorname{arccot} x)' = -\frac{1}{1 + x^2}$$`,
      note: String.raw`Hàm $\arcsin x$ và $\arccos x$ chỉ khả vi trên khoảng mở $|x| \lt 1$ (tại $x = \pm 1$ đạo hàm không tồn tại).`
    },
    {
      title: "[1.2] Quy tắc đạo hàm cơ bản & Đạo hàm hàm hợp",
      latex: String.raw`$$(uv)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \; (v \neq 0), \quad \big(f(u(x))\big)' = f'(u) \cdot u'(x)$$`,
      note: String.raw`Khi đạo hàm hàm hợp nhiều lớp, luôn nhân lần lượt với $u'(x)$ cho đến biến độc lập $x$.`
    },
    {
      title: "[1.2] Đạo hàm hàm dạng lũy thừa – mũ y = u(x)^v(x)",
      latex: String.raw`$$y = u(x)^{v(x)} \; (u(x) \gt 0) \implies \ln y = v \ln u \implies y' = u^v \left( v' \ln u + v \frac{u'}{u} \right)$$`,
      note: String.raw`Phương pháp: Lấy $\ln$ hai vế trước rồi mới đạo hàm hai vế theo biến $x$.`
    },
    {
      title: "[1.2] Đạo hàm hàm cho bởi phương trình tham số",
      latex: String.raw`$$\begin{cases} x = x(t) \\ y = y(t) \end{cases} \; (x'_t \neq 0) \implies y'_x = \frac{y'_t}{x'_t}, \quad y''_{xx} = \frac{(y'_x)'_t}{x'_t} = \frac{y''_t x'_t - y'_t x''_t}{(x'_t)^3}$$`,
      note: String.raw`Lưu ý bẫy hay sai: Khi tính đạo hàm cấp 2 $y''_{xx}$, phải lấy $(y'_x)'_t$ chia tiếp cho $x'_t$, mẫu số là $(x'_t)^3$.`
    },
    {
      title: "[1.2] Công thức Leibniz (Đạo hàm cấp n của tích)",
      latex: String.raw`$$(u \cdot v)^{(n)} = \sum_{k=0}^{n} C_n^k \, u^{(n-k)} v^{(k)}$$`,
      note: String.raw`Thường đặt $v$ là đa thức bậc thấp để các đạo hàm cấp cao $v^{(k)}$ triệt tiêu về $0$ nhanh chóng.`
    },
    {
      title: "[1.2] Các công thức đạo hàm cấp n hay dùng (n ≥ 1)",
      latex: String.raw`$$(e^{ax})^{(n)} = a^n e^{ax}$$
$$(\sin(ax+b))^{(n)} = a^n \sin\left(ax + b + n\frac{\pi}{2}\right), \quad (\cos(ax+b))^{(n)} = a^n \cos\left(ax + b + n\frac{\pi}{2}\right)$$
$$(\ln(ax+b))^{(n)} = \frac{(-1)^{n-1}(n-1)! \, a^n}{(ax+b)^n}, \quad \left(\frac{1}{ax+b}\right)^{(n)} = \frac{(-1)^n n! \, a^n}{(ax+b)^{n+1}}$$`,
      note: String.raw`Chú ý sự khác biệt giữa bậc lũy thừa và giai thừa ở hai công thức $\ln(ax+b)$ và $\frac{1}{ax+b}$.`
    },
    {
      title: "[1.2] Vi phân, Vi phân cấp cao & Tính gần đúng",
      latex: String.raw`$$df(x) = f'(x)\,dx, \quad d^n f(x) = f^{(n)}(x)\,dx^n \text{ (với } x \text{ là biến độc lập)}$$
$$f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x$$`,
      note: String.raw`Công thức $d^n f(x) = f^{(n)}(x)\,dx^n$ chỉ đúng khi $x$ là biến độc lập (không bảo toàn tính bất biến như vi phân cấp 1).`
    },
    {
      title: "[1.2] Các định lý giá trị trung bình: Rolle, Lagrange & Cauchy",
      latex: String.raw`$$\text{Rolle: } f(a) = f(b) \implies \exists c \in (a,b): f'(c) = 0$$
$$\text{Lagrange: } \exists c \in (a,b): f(b) - f(a) = f'(c)(b - a)$$
$$\text{Cauchy: } g'(x) \neq 0 \; \forall x \in (a,b) \implies \exists c \in (a,b): \frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}$$`,
      note: String.raw`Giả thiết chung bắt buộc: $f(x), g(x)$ liên tục trên đoạn $[a,b]$ và khả vi trên khoảng $(a,b)$.`
    },

    // --- 2. Nguyên hàm và Tích phân bất định ---
    {
      title: "[2.1] Bảng công thức nguyên hàm cơ bản",
      latex: String.raw`$$\int x^\alpha\,dx = \frac{x^{\alpha+1}}{\alpha+1} + C \; (\alpha \neq -1), \quad \int \frac{dx}{x} = \ln|x| + C$$
$$\int e^x\,dx = e^x + C, \quad \int a^x\,dx = \frac{a^x}{\ln a} + C \; (a \gt 0, a \neq 1)$$
$$\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C$$
$$\int \tan x\,dx = -\ln|\cos x| + C, \quad \int \cot x\,dx = \ln|\sin x| + C$$`,
      note: String.raw`Luôn kiểm tra điều kiện $\alpha \neq -1$ và đừng quên hằng số tích phân $+C$ ở nguyên hàm.`
    },
    {
      title: "[2.1] Bảng công thức nguyên hàm mở rộng hay gặp trong đề thi",
      latex: String.raw`$$\int \frac{dx}{\cos^2 x} = \tan x + C, \quad \int \frac{dx}{\sin^2 x} = -\cot x + C$$
$$\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\left(\frac{x}{a}\right) + C \; (a \neq 0), \quad \int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C \; (a \neq 0)$$
$$\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\left(\frac{x}{a}\right) + C \; (a \gt 0), \quad \int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C$$
$$\int \frac{dx}{\sin x} = \ln\left|\tan\frac{x}{2}\right| + C, \quad \int \frac{dx}{\cos x} = \ln\left|\tan\left(\frac{x}{2} + \frac{\pi}{4}\right)\right| + C$$`,
      note: String.raw`Nhóm công thức "vàng" giúp giải nhanh trực tiếp các tích phân phân thức và vô tỉ.`
    },
    {
      title: "[2.2] Đổi biến loại 1 & Đổi biến lượng giác khử căn (Loại 2, a > 0)",
      latex: String.raw`$$\text{Loại 1: } \int f(u)\,du = F(u) + C \implies \int f(u(x))u'(x)\,dx = F(u(x)) + C$$
$$\text{Gặp } \sqrt{a^2 - x^2}: \text{ đặt } x = a\sin t, \; t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \text{ (hoặc } x = a\cos t, \; t \in [0,\pi]\text{)}$$
$$\text{Gặp } \sqrt{a^2 + x^2}: \text{ đặt } x = a\tan t, \; t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$$
$$\text{Gặp } \sqrt{x^2 - a^2}: \text{ đặt } x = \frac{a}{\cos t}, \; t \in \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$$`,
      note: String.raw`Giới hạn khoảng của $t$ rất quan trọng để khi phá trị tuyệt đối căn thức không bị sai dấu.`
    },
    {
      title: "[2.2] Tích phân từng phần & Quy tắc Nhất Lô – Nhì Đa – Tam Lượng – Tứ Mũ",
      latex: String.raw`$$\int u\,dv = uv - \int v\,du$$`,
      note: String.raw`Thứ tự ưu tiên đặt $u$: Logarit / Lượng giác ngược $\to$ Đa thức $\to$ Lượng giác $\to$ Hàm mũ (phần còn lại là $dv$). Riêng dạng $\int e^{ax}\sin(bx)\,dx$ (hoặc $\cos(bx)$) từng phần lặp 2 lần rồi giải phương trình theo $I$.`
    },
    {
      title: "[2.3] Tích phân phân thức hữu tỉ P(x)/Q(x)",
      latex: String.raw`$$\deg P \ge \deg Q \implies \text{Chia đa thức trước}; \quad \int \frac{Ax + B}{x^2 + px + q}\,dx \; (\Delta \lt 0)$$`,
      note: String.raw`Phân tích $Q(x)$ thành các nhân tử $(x-x_i)^k$ và $(x^2+px+q)^m$, tách bằng hệ số bất định hoặc phương pháp che. Với mẫu bậc hai vô nghiệm, tách tử theo đạo hàm mẫu $(2x+p)$ để ra $\ln(x^2+px+q)$, phần hằng số ghép bình phương đủ ra $\arctan$.`
    },
    {
      title: "[2.3] Tích phân hàm hữu tỉ theo sin x, cos x",
      latex: String.raw`$$\text{Tổng quát (} t = \tan\frac{x}{2}\text{): } \sin x = \frac{2t}{1+t^2}, \quad \cos x = \frac{1-t^2}{1+t^2}, \quad dx = \frac{2\,dt}{1+t^2}$$`,
      note: String.raw`Mẹo rút gọn trước khi dùng vạn năng: Chẵn theo $\sin x, \cos x \implies t = \tan x \; (dx = \frac{dt}{1+t^2})$; Lẻ theo $\sin x \implies t = \cos x$; Lẻ theo $\cos x \implies t = \sin x$.`
    },

    // --- 3. Tích phân xác định, suy rộng & Ứng dụng ---
    {
      title: "[3.1] Công thức Newton – Leibniz & Tính chất đối xứng trên [-a, a]",
      latex: String.raw`$$\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a)$$
$$\int_{-a}^{a} f(x)\,dx = \begin{cases} 0 & \text{nếu } f(x) \text{ lẻ } (f(-x) = -f(x)) \\ 2\int_0^a f(x)\,dx & \text{nếu } f(x) \text{ chẵn } (f(-x) = f(x)) \end{cases}$$`,
      note: String.raw`Khi đổi biến $t = u(x)$ trong tích phân xác định: nhớ đổi cận ($x=a \to t=u(a)$, $x=b \to t=u(b)$), không cần trả lại biến $x$. Từng phần: $\int_a^b u\,dv = uv\big|_a^b - \int_a^b v\,du$.`
    },
    {
      title: "[3.1] Đạo hàm của tích phân theo cận biến thiên",
      latex: String.raw`$$\frac{d}{dx} \int_{u(x)}^{v(x)} f(t)\,dt = f\big(v(x)\big) \cdot v'(x) - f\big(u(x)\big) \cdot u'(x)$$`,
      note: String.raw`Thường kết hợp với quy tắc L'Hôpital để khử dạng vô định $\frac{0}{0}$ khi tính giới hạn chứa tích phân.`
    },
    {
      title: "[3.2] Tích phân suy rộng Loại 1 & Loại 2 + Tiêu chuẩn hội tụ",
      latex: String.raw`$$\text{Loại 1: } \int_a^{+\infty} f(x)\,dx = \lim_{b\to +\infty}\int_a^b f(x)\,dx; \quad \int_a^{+\infty}\frac{dx}{x^\alpha} \; (a \gt 0): \text{ hội tụ} \iff \alpha \gt 1$$
$$\text{Loại 2: } \int_a^b f(x)\,dx = \lim_{\varepsilon\to 0^+}\int_{a+\varepsilon}^b f(x)\,dx; \quad \int_a^b \frac{dx}{(x-a)^\alpha} \; (b \gt a): \text{ hội tụ} \iff \alpha \lt 1$$`,
      note: String.raw`Tiêu chuẩn so sánh tương đương (cho hàm dương $f \gt 0, g \gt 0$): Nếu $f(x) \sim g(x)$ khi $x \to +\infty$ (loại 1) hoặc $x \to a^+$ (loại 2), hai tích phân cùng hội tụ hoặc cùng phân kỳ. Thường dùng VCB/VCL quy về $\frac{1}{x^\alpha}$ hoặc $\frac{1}{(x-a)^\alpha}$.`
    },
    {
      title: "[3.3] Ứng dụng hình học của tích phân xác định trên [a, b]",
      latex: String.raw`$$S = \int_a^b |f(x) - g(x)|\,dx, \quad L_{\text{phẳng}} = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx, \quad L_{\text{tham số}} = \int_\alpha^\beta \sqrt{\big(x'(t)\big)^2 + \big(y'(t)\big)^2}\,dt$$
$$V_x = \pi \int_a^b \big(f(x)\big)^2\,dx, \quad V_y = 2\pi \int_a^b x|f(x)|\,dx \; (a \ge 0)$$`,
      note: String.raw`Chú ý phân biệt hệ số của thể tích tròn xoay: quay quanh $Ox$ là $\pi \int y^2 dx$, quay quanh $Oy$ là $2\pi \int x|y|dx$.`
    }
  ],

  // ========================================================================
  // TAB 2: 18 FLASHCARDS TRỌNG TÂM
  // ========================================================================
  flashcards: [
    {
      front: String.raw`Đạo hàm của $y = a^x$ và $y = \log_a|x|$ ($a \gt 0, a \neq 1$)?`,
      back: String.raw`$$(a^x)' = a^x \ln a, \qquad (\log_a|x|)' = \frac{1}{x \ln a}$$`
    },
    {
      front: String.raw`Đạo hàm của 4 hàm lượng giác ngược: $\arcsin x, \arccos x, \arctan x, \operatorname{arccot} x$?`,
      back: String.raw`$$(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}, \quad (\arccos x)' = -\frac{1}{\sqrt{1-x^2}} \; (|x|\lt 1)$$
$$(\arctan x)' = \frac{1}{1+x^2}, \quad (\operatorname{arccot} x)' = -\frac{1}{1+x^2}$$`
    },
    {
      front: String.raw`Cách tính đạo hàm hàm lũy thừa – mũ $y = u(x)^{v(x)}$ ($u(x) \gt 0$)?`,
      back: String.raw`Lấy $\ln$ hai vế ($\ln y = v\ln u$) rồi đạo hàm theo $x$:
$$y' = u^v \left( v'\ln u + v\frac{u'}{u} \right)$$`
    },
    {
      front: String.raw`Công thức tính $y'_x$ và $y''_{xx}$ của hàm tham số $x=x(t), y=y(t)$ ($x'_t \neq 0$)?`,
      back: String.raw`$$y'_x = \frac{y'_t}{x'_t}, \qquad y''_{xx} = \frac{(y'_x)'_t}{x'_t} = \frac{y''_t x'_t - y'_t x''_t}{(x'_t)^3}$$`
    },
    {
      front: String.raw`Công thức Leibniz tính đạo hàm cấp $n$ của tích $(u \cdot v)^{(n)}$?`,
      back: String.raw`$$(u \cdot v)^{(n)} = \sum_{k=0}^{n} C_n^k u^{(n-k)} v^{(k)}$$`
    },
    {
      front: String.raw`Đạo hàm cấp $n$ của $\sin(ax+b)$ và $\ln(ax+b)$?`,
      back: String.raw`$$(\sin(ax+b))^{(n)} = a^n \sin\left(ax+b+n\frac{\pi}{2}\right)$$
$$(\ln(ax+b))^{(n)} = \frac{(-1)^{n-1}(n-1)!a^n}{(ax+b)^n}$$`
    },
    {
      front: String.raw`Phát biểu kết luận của 3 định lý giá trị trung bình: Rolle, Lagrange, Cauchy?`,
      back: String.raw`Rolle ($f(a)=f(b)$): $\exists c \in (a,b): f'(c)=0$.<br>Lagrange: $f(b)-f(a)=f'(c)(b-a)$.<br>Cauchy ($g'(x)\neq 0$): $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}$.`
    },
    {
      front: String.raw`Công thức tính $\int \frac{dx}{x^2 + a^2}$ và $\int \frac{dx}{x^2 - a^2}$ ($a \neq 0$)?`,
      back: String.raw`$$\int \frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\left(\frac{x}{a}\right)+C$$
$$\int \frac{dx}{x^2-a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C$$`
    },
    {
      front: String.raw`Công thức tính $\int \frac{dx}{\sqrt{a^2 - x^2}}$ ($a \gt 0$) và $\int \frac{dx}{\sqrt{x^2 \pm a^2}}$?`,
      back: String.raw`$$\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\left(\frac{x}{a}\right) + C$$
$$\int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C$$`
    },
    {
      front: String.raw`Công thức tính $\int \frac{dx}{\sin x}$ và $\int \frac{dx}{\cos x}$?`,
      back: String.raw`$$\int \frac{dx}{\sin x} = \ln\left|\tan\frac{x}{2}\right| + C$$
$$\int \frac{dx}{\cos x} = \ln\left|\tan\left(\frac{x}{2}+\frac{\pi}{4}\right)\right| + C$$`
    },
    {
      front: String.raw`Cách đặt ẩn phụ lượng giác khi gặp $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ và $\sqrt{x^2-a^2}$ ($a \gt 0$)?`,
      back: String.raw`$\sqrt{a^2-x^2} \implies x = a\sin t, \; t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$<br>$\sqrt{a^2+x^2} \implies x = a\tan t, \; t \in (-\frac{\pi}{2}, \frac{\pi}{2})$<br>$\sqrt{x^2-a^2} \implies x = \frac{a}{\cos t}, \; t \in [0, \frac{\pi}{2}) \cup (\frac{\pi}{2}, \pi]$`
    },
    {
      front: String.raw`Thứ tự ưu tiên chọn $u$ trong tích phân từng phần $\int u\,dv = uv - \int v\,du$?`,
      back: String.raw`<strong>Nhất Lô – Nhì Đa – Tam Lượng – Tứ Mũ</strong>:<br>Logarit / Lượng giác ngược $\to$ Đa thức $\to$ Lượng giác $\to$ Hàm mũ.`
    },
    {
      front: String.raw`Công thức đổi biến vạn năng $t = \tan\frac{x}{2}$ cho tích phân lượng giác?`,
      back: String.raw`$$\sin x = \frac{2t}{1+t^2}, \quad \cos x = \frac{1-t^2}{1+t^2}, \quad dx = \frac{2\,dt}{1+t^2}$$`
    },
    {
      front: String.raw`Công thức đạo hàm của tích phân theo cận biến thiên $\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt$?`,
      back: String.raw`$$\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\big(v(x)\big) \cdot v'(x) - f\big(u(x)\big) \cdot u'(x)$$`
    },
    {
      front: String.raw`Điều kiện hội tụ của 2 tích phân suy rộng mẫu $\int_a^{+\infty} \frac{dx}{x^\alpha}$ ($a \gt 0$) và $\int_a^b \frac{dx}{(x-a)^\alpha}$ ($b \gt a$)?`,
      back: String.raw`Loại 1 (cận $+\infty$): Hội tụ $\iff \alpha \gt 1$.<br>Loại 2 (tại cận $a$): Hội tụ $\iff \alpha \lt 1$.`
    },
    {
      front: String.raw`Công thức tính độ dài cung phẳng $y=f(x)$ và cung tham số $x=x(t), y=y(t)$?`,
      back: String.raw`$$L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx, \qquad L = \int_\alpha^\beta \sqrt{(x'(t))^2 + (y'(t))^2}\,dt$$`
    },
    {
      front: String.raw`Công thức tính thể tích vật thể tròn xoay khi quay quanh trục $Ox$ và quanh trục $Oy$ ($a \ge 0$)?`,
      back: String.raw`Quay quanh $Ox$: $V_x = \pi \int_a^b \big(f(x)\big)^2\,dx$<br>Quay quanh $Oy$: $V_y = 2\pi \int_a^b x|f(x)|\,dx$`
    },
    {
      front: String.raw`Cách xử lý mẫu bậc hai vô nghiệm $\int \frac{Ax+B}{x^2+px+q}\,dx$?`,
      back: String.raw`Tách tử số theo đạo hàm mẫu $(2x+p)$ để lấy nguyên hàm ra $\ln(x^2+px+q)$, phần hằng số còn lại ghép bình phương đủ ở mẫu để ra $\arctan$.`
    }
  ],

  // ========================================================================
  // TAB 3: 15 CÂU TRẮC NGHIỆM TỪ CƠ BẢN ĐẾN NÂNG CAO
  // ========================================================================
  quizzes: [
    {
      question: String.raw`Đạo hàm của hàm số $y = \log_3|x|$ (với $x \neq 0$) là:`,
      options: [
        String.raw`$\frac{\ln 3}{x}$`,
        String.raw`$\frac{1}{x \ln 3}$`,
        String.raw`$\frac{1}{|x| \ln 3}$`,
        String.raw`$\frac{3^x}{\ln 3}$`
      ],
      answer: 1,
      explanation: String.raw`Áp dụng công thức $(\log_a|x|)' = \frac{1}{x \ln a}$ với $a = 3 \implies y' = \frac{1}{x \ln 3}$.`
    },
    {
      question: String.raw`Đạo hàm của hàm số $y = \arccos(2x)$ (với $|x| \lt \frac{1}{2}$) là:`,
      options: [
        String.raw`$\frac{2}{\sqrt{1 - 4x^2}}$`,
        String.raw`$-\frac{1}{\sqrt{1 - 4x^2}}$`,
        String.raw`$-\frac{2}{\sqrt{1 - 4x^2}}$`,
        String.raw`$\frac{2}{1 + 4x^2}$`
      ],
      answer: 2,
      explanation: String.raw`Áp dụng đạo hàm hàm hợp $(\arccos u)' = -\frac{u'}{\sqrt{1-u^2}}$ với $u = 2x \implies y' = -\frac{2}{\sqrt{1 - 4x^2}}$.`
    },
    {
      question: String.raw`Cho hàm lũy thừa – mũ $y = x^{\sin x}$ ($x \gt 0$). Đạo hàm $y'$ bằng:`,
      options: [
        String.raw`$x^{\sin x} \left( \cos x \ln x + \frac{\sin x}{x} \right)$`,
        String.raw`$\sin x \cdot x^{\sin x - 1}$`,
        String.raw`$x^{\sin x} \left( \sin x \ln x + \frac{\cos x}{x} \right)$`,
        String.raw`$x^{\sin x} \cos x \ln x$`
      ],
      answer: 0,
      explanation: String.raw`Áp dụng $(u^v)' = u^v\left(v'\ln u + v\frac{u'}{u}\right)$ với $u=x, v=\sin x \implies y' = x^{\sin x}\left(\cos x \ln x + \frac{\sin x}{x}\right)$.`
    },
    {
      question: String.raw`Cho hàm tham số $\begin{cases} x = t^2 + 1 \\ y = t^3 - 3t \end{cases}$. Giá trị đạo hàm $y'_x$ tại $t = 2$ là:`,
      options: [
        String.raw`$\frac{4}{9}$`,
        String.raw`$\frac{9}{4}$`,
        String.raw`$9$`,
        String.raw`$\frac{3}{2}$`
      ],
      answer: 1,
      explanation: String.raw`Ta có $x'_t = 2t \implies x'(2) = 4$; $y'_t = 3t^2 - 3 \implies y'(2) = 9$. Do đó $y'_x(2) = \frac{y'_t(2)}{x'_t(2)} = \frac{9}{4}$.`
    },
    {
      question: String.raw`Đạo hàm cấp $n$ ($n \ge 1$) của hàm số $y = \sin(2x + 1)$ là:`,
      options: [
        String.raw`$2^n \sin(2x + 1)$`,
        String.raw`$2^n \cos\left(2x + 1 + n\frac{\pi}{2}\right)$`,
        String.raw`$2^n \sin\left(2x + 1 + n\frac{\pi}{2}\right)$`,
        String.raw`$(-1)^n 2^n \sin\left(2x + 1 + n\frac{\pi}{2}\right)$`
      ],
      answer: 2,
      explanation: String.raw`Áp dụng công thức $(\sin(ax+b))^{(n)} = a^n \sin\left(ax+b+n\frac{\pi}{2}\right)$ với $a = 2, b = 1$.`
    },
    {
      question: String.raw`Đạo hàm cấp $4$ của hàm số $y = \ln(2x + 1)$ là:`,
      options: [
        String.raw`$\frac{48}{(2x+1)^4}$`,
        String.raw`$-\frac{96}{(2x+1)^4}$`,
        String.raw`$-\frac{48}{(2x+1)^4}$`,
        String.raw`$\frac{96}{(2x+1)^4}$`
      ],
      answer: 1,
      explanation: String.raw`Với $(\ln(ax+b))^{(n)} = \frac{(-1)^{n-1}(n-1)!a^n}{(ax+b)^n}$ tại $n=4, a=2$: tử số là $(-1)^3 \cdot 3! \cdot 2^4 = -1 \cdot 6 \cdot 16 = -96$.`
    },
    {
      question: String.raw`Sử dụng công thức vi phân tính gần đúng $f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x$, giá trị gần đúng của $\sqrt{1{,}04}$ là:`,
      options: [
        String.raw`$1{,}01$`,
        String.raw`$1{,}02$`,
        String.raw`$1{,}04$`,
        String.raw`$1{,}002$`
      ],
      answer: 1,
      explanation: String.raw`Chọn $f(x) = \sqrt{x}, x_0 = 1, \Delta x = 0{,}04$. Ta có $f'(1) = \frac{1}{2\sqrt{1}} = 0{,}5 \implies \sqrt{1{,}04} \approx 1 + 0{,}5 \times 0{,}04 = 1{,}02$.`
    },
    {
      question: String.raw`Cho $f(x)$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$. Để áp dụng được Định lý Rolle tồn tại $c \in (a,b)$ sao cho $f'(c) = 0$, cần thêm điều kiện nào?`,
      options: [
        String.raw`$f(a) = f(b)$`,
        String.raw`$f(a) \cdot f(b) \lt 0$`,
        String.raw`$f'(a) = f'(b)$`,
        String.raw`$f(x) \gt 0 \; \forall x \in [a,b]$`
      ],
      answer: 0,
      explanation: String.raw`Định lý Rolle đòi hỏi 3 điều kiện: liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a) = f(b)$.`
    },
    {
      question: String.raw`Nguyên hàm $\int \frac{dx}{x^2 + 9}$ bằng:`,
      options: [
        String.raw`$\arctan\left(\frac{x}{3}\right) + C$`,
        String.raw`$\frac{1}{3}\arctan\left(\frac{x}{3}\right) + C$`,
        String.raw`$\frac{1}{6}\ln\left|\frac{x-3}{x+3}\right| + C$`,
        String.raw`$\frac{1}{9}\arctan\left(\frac{x}{9}\right) + C$`
      ],
      answer: 1,
      explanation: String.raw`Áp dụng $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\left(\frac{x}{a}\right) + C$ với $a = 3$.`
    },
    {
      question: String.raw`Để tính nguyên hàm có chứa $\sqrt{9 - x^2}$ bằng phương pháp đổi biến lượng giác, phép đặt chuẩn là:`,
      options: [
        String.raw`$x = 3\tan t$ với $t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$`,
        String.raw`$x = \frac{3}{\cos t}$ với $t \in \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$`,
        String.raw`$x = 3\sin t$ với $t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$`,
        String.raw`$x = 9\sin t$ với $t \in [0, 2\pi]$`
      ],
      answer: 2,
      explanation: String.raw`Với $\sqrt{a^2 - x^2}$ ($a = 3$), đặt $x = a\sin t = 3\sin t$ với $t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ để $\cos t \ge 0$.`
    },
    {
      question: String.raw`Khi tính nguyên hàm $I = \int x^2 \ln x\,dx$ bằng phương pháp từng phần, theo quy tắc "Nhất Lô – Nhì Đa – Tam Lượng – Tứ Mũ", ta nên đặt:`,
      options: [
        String.raw`$u = x^2, \; dv = \ln x\,dx$`,
        String.raw`$u = \ln x, \; dv = x^2\,dx$`,
        String.raw`$u = x^2\ln x, \; dv = dx$`,
        String.raw`$u = x, \; dv = x\ln x\,dx$`
      ],
      answer: 1,
      explanation: String.raw`Hàm logarit đứng ưu tiên số 1 ("Nhất Lô"), đa thức đứng số 2 ("Nhì Đa"), nên đặt $u = \ln x$ và $dv = x^2\,dx$.`
    },
    {
      question: String.raw`Tính tích phân xác định $I = \int_{-2}^{2} \left(x^3 \cos x + x^2\right)dx$:`,
      options: [
        String.raw`$0$`,
        String.raw`$\frac{8}{3}$`,
        String.raw`$\frac{16}{3}$`,
        String.raw`$\frac{32}{3}$`
      ],
      answer: 2,
      explanation: String.raw`Trên $[-2,2]$: $x^3\cos x$ là hàm lẻ nên tích phân bằng $0$; $x^2$ là hàm chẵn nên $I = 2\int_0^2 x^2\,dx = 2\cdot\frac{2^3}{3} = \frac{16}{3}$.`
    },
    {
      question: String.raw`Cho hàm số $F(x) = \int_{x}^{x^2} e^{-t^2}\,dt$. Đạo hàm $F'(x)$ bằng:`,
      options: [
        String.raw`$e^{-x^4} - e^{-x^2}$`,
        String.raw`$2x e^{-x^4} - e^{-x^2}$`,
        String.raw`$2x e^{-x^2} - e^{-x^4}$`,
        String.raw`$e^{-x^4} \cdot 2x$`
      ],
      answer: 1,
      explanation: String.raw`Áp dụng $\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)$ với $v(x)=x^2, u(x)=x \implies F'(x) = 2x e^{-x^4} - e^{-x^2}$.`
    },
    {
      question: String.raw`Xét hai tích phân suy rộng $I_1 = \int_1^{+\infty} \frac{dx}{x\sqrt{x}}$ và $I_2 = \int_0^1 \frac{dx}{x}$. Kết luận nào sau đây đúng?`,
      options: [
        String.raw`Cả $I_1$ và $I_2$ đều hội tụ`,
        String.raw`$I_1$ phân kỳ, $I_2$ hội tụ`,
        String.raw`$I_1$ hội tụ, $I_2$ phân kỳ`,
        String.raw`Cả $I_1$ và $I_2$ đều phân kỳ`
      ],
      answer: 2,
      explanation: String.raw`$I_1 = \int_1^{+\infty} \frac{dx}{x^{3/2}}$ là loại 1 có $\alpha = \frac{3}{2} \gt 1$ nên hội tụ. $I_2 = \int_0^1 \frac{dx}{x^1}$ là loại 2 tại $0$ có $\alpha = 1 \ge 1$ nên phân kỳ.`
    },
    {
      question: String.raw`Cho hình phẳng giới hạn bởi $y = \sqrt{x}$, trục $Ox$ và hai đường $x = 0, x = 2$ quay quanh trục $Oy$. Công thức đúng tính thể tích $V_y$ là:`,
      options: [
        String.raw`$\pi \int_0^2 x\,dx$`,
        String.raw`$2\pi \int_0^2 x\sqrt{x}\,dx$`,
        String.raw`$2\pi \int_0^2 \sqrt{x}\,dx$`,
        String.raw`$\pi \int_0^2 x^2\,dx$`
      ],
      answer: 1,
      explanation: String.raw`Áp dụng công thức thể tích tròn xoay quanh trục $Oy$ trên $[a,b]$ ($a \ge 0$): $V_y = 2\pi \int_a^b x|f(x)|\,dx = 2\pi \int_0^2 x\sqrt{x}\,dx$.`
    }
  ]
});

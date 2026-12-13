// File bổ sung 20 Bài tập Giải tích 1 (4 mức độ) — Biên soạn: Viễn Ngư (Nguyễn Bền Vững)
// Tải file này lên GitHub cùng thư mục với index.html
// Thêm ngay DƯỚI dòng giai-tich-1.js trong <head>: <script src="bai-tap-giai-tich-1.js?v=1"></script>

(function () {
  window.ALL_SUBJECTS = window.ALL_SUBJECTS || [];
  const gt1 = window.ALL_SUBJECTS.find(s => s.id === "giai-tich-1");
  if (!gt1) return;

  const RAW_EXERCISES = [
    {
      "id": "GT1-NB-01", "levelLabel": "Nhận biết", "topic": "Giới hạn & Liên tục",
      "title": "Giới hạn lượng giác cơ bản dạng 0/0",
      "question": "Tính giới hạn $L = \\lim_{x \\to 0} \\dfrac{\\sin(5x)}{3x}$.",
      "hint": "Áp dụng giới hạn cơ bản $\\lim_{u \\to 0} \\dfrac{\\sin u}{u} = 1$ (hoặc $\\sin(5x) \\sim 5x$ khi $x \\to 0$).",
      "steps": [
        { "step": 1, "description": "Nhận diện dạng vô định $\\dfrac{0}{0}$ khi $x \\to 0$ và tách hệ số để xuất hiện $\\dfrac{\\sin(5x)}{5x}$.", "math": "L = \\lim_{x \\to 0} \\frac{\\sin(5x)}{5x} \\cdot \\frac{5}{3}" },
        { "step": 2, "description": "Áp dụng $\\lim_{x \\to 0} \\dfrac{\\sin(5x)}{5x} = 1$.", "math": "L = 1 \\cdot \\frac{5}{3} = \\frac{5}{3}" }
      ],
      "finalAnswer": "\\dfrac{5}{3}", "tags": ["gioi-han", "luong-giac", "vo-cung-be"]
    },
    {
      "id": "GT1-NB-02", "levelLabel": "Nhận biết", "topic": "Đạo hàm & Vi phân",
      "title": "Đạo hàm tổng các hàm sơ cấp cơ bản",
      "question": "Tính đạo hàm $f'(x)$ của hàm số $f(x) = x^4 - 3e^{2x} + \\ln x$ với $x \\gt 0$.",
      "hint": "Áp dụng quy tắc đạo hàm tổng/hiệu và bảng đạo hàm cơ bản kết hợp $(e^{2x})' = 2e^{2x}$.",
      "steps": [
        { "step": 1, "description": "Lấy đạo hàm từng số hạng theo quy tắc tuyến tính.", "math": "f'(x) = (x^4)' - 3(e^{2x})' + (\\ln x)'" },
        { "step": 2, "description": "Áp dụng $(x^4)' = 4x^3$, $(e^{2x})' = 2e^{2x}$ và $(\\ln x)' = \\dfrac{1}{x}$.", "math": "f'(x) = 4x^3 - 6e^{2x} + \\frac{1}{x}" }
      ],
      "finalAnswer": "4x^3 - 6e^{2x} + \\dfrac{1}{x}", "tags": ["dao-ham", "ham-so-cap"]
    },
    {
      "id": "GT1-NB-03", "levelLabel": "Nhận biết", "topic": "Nguyên hàm",
      "title": "Nguyên hàm trực tiếp từ bảng cơ bản",
      "question": "Tìm họ nguyên hàm $I = \\int (3x^2 - 4\\cos x + 2e^x)\\,dx$.",
      "hint": "Tách thành tổng các nguyên hàm cơ bản và dùng công thức $\\int x^n\\,dx$, $\\int \\cos x\\,dx$, $\\int e^x\\,dx$.",
      "steps": [
        { "step": 1, "description": "Tách nguyên hàm thành tổng các nguyên hàm cơ bản.", "math": "I = 3\\int x^2\\,dx - 4\\int \\cos x\\,dx + 2\\int e^x\\,dx" },
        { "step": 2, "description": "Áp dụng bảng nguyên hàm cơ bản và cộng hằng số $C$.", "math": "I = x^3 - 4\\sin x + 2e^x + C" }
      ],
      "finalAnswer": "x^3 - 4\\sin x + 2e^x + C", "tags": ["nguyen-ham", "co-ban"]
    },
    {
      "id": "GT1-NB-04", "levelLabel": "Nhận biết", "topic": "Tích phân xác định",
      "title": "Tích phân xác định đa thức bằng Newton-Leibniz",
      "question": "Tính tích phân xác định $J = \\int_0^1 (3x^2 + 2x + 1)\\,dx$.",
      "hint": "Tìm một nguyên hàm $F(x)$ của đa thức rồi tính $F(1) - F(0)$.",
      "steps": [
        { "step": 1, "description": "Tìm một nguyên hàm của $3x^2 + 2x + 1$.", "math": "F(x) = x^3 + x^2 + x" },
        { "step": 2, "description": "Áp dụng công thức Newton-Leibniz trên đoạn $[0, 1]$.", "math": "J = (1^3 + 1^2 + 1) - (0^3 + 0^2 + 0) = 3" }
      ],
      "finalAnswer": "3", "tags": ["tich-phan-xac-dinh", "newton-leibniz"]
    },
    {
      "id": "GT1-NB-05", "levelLabel": "Nhận biết", "topic": "Tích phân suy rộng",
      "title": "Tích phân suy rộng loại 1 cơ bản",
      "question": "Tính tích phân suy rộng $K = \\int_1^{+\\infty} \\dfrac{dx}{x^2}$.",
      "hint": "Viết theo định nghĩa $\\lim_{b \\to +\\infty} \\int_1^b x^{-2}\\,dx$.",
      "steps": [
        { "step": 1, "description": "Chuyển tích phân suy rộng về giới hạn của tích phân xác định.", "math": "K = \\lim_{b \\to +\\infty} \\int_1^b x^{-2}\\,dx = \\lim_{b \\to +\\infty} \\left[-\\frac{1}{x}\\right]_1^b" },
        { "step": 2, "description": "Thay cận và lấy giới hạn khi $b \\to +\\infty$.", "math": "K = \\lim_{b \\to +\\infty} \\left(-\\frac{1}{b} + 1\\right) = 1" }
      ],
      "finalAnswer": "1", "tags": ["tich-phan-suy-rong", "loai-1"]
    },
    {
      "id": "GT1-TH-01", "levelLabel": "Thông hiểu", "topic": "Giới hạn & Liên tục",
      "title": "Tính giới hạn bằng vô cùng bé tương đương",
      "question": "Tính giới hạn $L = \\lim_{x \\to 0} \\dfrac{1 - \\cos(4x)}{x\\sin(2x)}$.",
      "hint": "Khi $u \\to 0$, dùng $1 - \\cos u \\sim \\dfrac{u^2}{2}$ và $\\sin u \\sim u$.",
      "steps": [
        { "step": 1, "description": "Xác định các vô cùng bé tương đương khi $x \\to 0$.", "math": "1 - \\cos(4x) \\sim \\frac{(4x)^2}{2} = 8x^2, \\quad \\sin(2x) \\sim 2x" },
        { "step": 2, "description": "Thay vào biểu thức dạng thương và rút gọn.", "math": "L = \\lim_{x \\to 0} \\frac{8x^2}{x \\cdot 2x} = \\lim_{x \\to 0} 4 = 4" }
      ],
      "finalAnswer": "4", "tags": ["gioi-han", "vo-cung-be", "luong-giac"]
    },
    {
      "id": "GT1-TH-02", "levelLabel": "Thông hiểu", "topic": "Đạo hàm & Vi phân",
      "title": "Đạo hàm hàm hợp chứa hàm lượng giác ngược và căn thức",
      "question": "Tính đạo hàm $y'$ của hàm số $y = \\arctan(3x) + \\sqrt{x^2 + 1}$.",
      "hint": "Dùng quy tắc hàm hợp: $(\\arctan u)' = \\dfrac{u'}{1 + u^2}$ và $(\\sqrt{v})' = \\dfrac{v'}{2\\sqrt{v}}$.",
      "steps": [
        { "step": 1, "description": "Tính đạo hàm của từng số hạng theo quy tắc hàm hợp.", "math": "(\\arctan(3x))' = \\frac{(3x)'}{1 + (3x)^2} = \\frac{3}{1 + 9x^2}" },
        { "step": 2, "description": "Tính đạo hàm của căn thức và cộng kết quả.", "math": "(\\sqrt{x^2 + 1})' = \\frac{x}{\\sqrt{x^2 + 1}} \\implies y' = \\frac{3}{1 + 9x^2} + \\frac{x}{\\sqrt{x^2 + 1}}" }
      ],
      "finalAnswer": "\\dfrac{3}{1 + 9x^2} + \\dfrac{x}{\\sqrt{x^2 + 1}}", "tags": ["dao-ham", "ham-hop", "luong-giac-nguoc"]
    },
    {
      "id": "GT1-TH-03", "levelLabel": "Thông hiểu", "topic": "Nguyên hàm",
      "title": "Nguyên hàm đổi biến loại 1 dạng u'/u",
      "question": "Tìm họ nguyên hàm $I = \\int \\dfrac{2x}{x^2 + 5}\\,dx$.",
      "hint": "Nhận xét tử số $2x$ chính là đạo hàm của mẫu số $x^2 + 5$, đặt $t = x^2 + 5$.",
      "steps": [
        { "step": 1, "description": "Đặt $t = x^2 + 5 \\implies dt = 2x\\,dx$.", "math": "I = \\int \\frac{dt}{t} = \\ln|t| + C" },
        { "step": 2, "description": "Trả lại biến $x$ (vì $x^2 + 5 \\gt 0$ với mọi $x \\in \\mathbb{R}$ nên bỏ dấu trị tuyệt đối).", "math": "I = \\ln(x^2 + 5) + C" }
      ],
      "finalAnswer": "\\ln(x^2 + 5) + C", "tags": ["nguyen-ham", "doi-bien"]
    },
    {
      "id": "GT1-TH-04", "levelLabel": "Thông hiểu", "topic": "Tích phân xác định",
      "title": "Tích phân xác định lượng giác bằng đổi biến",
      "question": "Tính tích phân $J = \\int_0^{\\pi/2} \\sin^2 x \\cos x\\,dx$.",
      "hint": "Đặt $t = \\sin x$ và nhớ đổi cận tích phân theo biến mới $t$.",
      "steps": [
        { "step": 1, "description": "Đặt $t = \\sin x \\implies dt = \\cos x\\,dx$. Đổi cận: $x = 0 \\Rightarrow t = 0$; $x = \\dfrac{\\pi}{2} \\Rightarrow t = 1$.", "math": "J = \\int_0^1 t^2\\,dt" },
        { "step": 2, "description": "Tính tích phân theo biến $t$.", "math": "J = \\left.\\frac{t^3}{3}\\right|_0^1 = \\frac{1}{3}" }
      ],
      "finalAnswer": "\\dfrac{1}{3}", "tags": ["tich-phan-xac-dinh", "doi-bien", "luong-giac"]
    },
    {
      "id": "GT1-TH-05", "levelLabel": "Thông hiểu", "topic": "Giới hạn & Liên tục",
      "title": "Tìm tham số để hàm số liên tục tại một điểm",
      "question": "Tìm hằng số $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{\\ln(1 + 6x)}{2x} & \\text{khi } x \\neq 0 \\\\ m & \\text{khi } x = 0 \\end{cases}$ liên tục tại $x = 0$.",
      "hint": "Hàm số liên tục tại $x = 0$ khi và chỉ khi $\\lim_{x \\to 0} f(x) = f(0)$.",
      "steps": [
        { "step": 1, "description": "Tính giới hạn $\\lim_{x \\to 0} f(x)$ bằng vô cùng bé tương đương $\\ln(1 + 6x) \\sim 6x$.", "math": "\\lim_{x \\to 0} \\frac{\\ln(1 + 6x)}{2x} = \\lim_{x \\to 0} \\frac{6x}{2x} = 3" },
        { "step": 2, "description": "Cho giới hạn bằng $f(0) = m$ để hàm số liên tục tại $x = 0$.", "math": "m = 3" }
      ],
      "finalAnswer": "m = 3", "tags": ["lien-tuc", "gioi-han", "tham-so"]
    },
    {
      "id": "GT1-VD-01", "levelLabel": "Vận dụng", "topic": "Giới hạn & Liên tục",
      "title": "Giới hạn dạng vô định 1 mũ vô cực",
      "question": "Tính giới hạn $L = \\lim_{x \\to 0} (1 + 2\\sin x)^{\\frac{1}{\\tan(3x)}}$.",
      "hint": "Dạng vô định $1^\\infty$; lấy $\\ln$ hai vế hoặc dùng công thức nhanh $\\lim u^v = e^{\\lim v(u - 1)}$.",
      "steps": [
        { "step": 1, "description": "Đặt $A = \\ln L$ để đưa về dạng vô định $\\dfrac{0}{0}$.", "math": "A = \\lim_{x \\to 0} \\frac{\\ln(1 + 2\\sin x)}{\\tan(3x)}" },
        { "step": 2, "description": "Dùng $\\ln(1 + 2\\sin x) \\sim 2\\sin x \\sim 2x$ và $\\tan(3x) \\sim 3x$ khi $x \\to 0$.", "math": "A = \\lim_{x \\to 0} \\frac{2x}{3x} = \\frac{2}{3}" },
        { "step": 3, "description": "Suy ra kết quả $L = e^A$.", "math": "L = e^{2/3}" }
      ],
      "finalAnswer": "e^{2/3}", "tags": ["gioi-han", "dang-vo-dinh-1-mu-vo-cuc", "vo-cung-be"]
    },
    {
      "id": "GT1-VD-02", "levelLabel": "Vận dụng", "topic": "Đạo hàm & Vi phân",
      "title": "Đạo hàm hàm lũy thừa - mũ bằng phương pháp logarit",
      "question": "Tính đạo hàm $y'$ của hàm số $y = x^{\\sin x}$ với $x \\gt 0$.",
      "hint": "Lấy $\\ln$ hai vế $\\ln y = \\sin x \\cdot \\ln x$ rồi đạo hàm hai vế theo $x$.",
      "steps": [
        { "step": 1, "description": "Lấy logarit tự nhiên hai vế (vì $x \\gt 0 \\implies y \\gt 0$).", "math": "\\ln y = \\sin x \\cdot \\ln x" },
        { "step": 2, "description": "Đạo hàm hai vế theo biến $x$, chú ý $(\\ln y)' = \\dfrac{y'}{y}$.", "math": "\\frac{y'}{y} = \\cos x \\cdot \\ln x + \\sin x \\cdot \\frac{1}{x}" },
        { "step": 3, "description": "Nhân hai vế với $y = x^{\\sin x}$ để tìm $y'$.", "math": "y' = x^{\\sin x}\\left(\\cos x \\ln x + \\frac{\\sin x}{x}\\right)" }
      ],
      "finalAnswer": "x^{\\sin x}\\left(\\cos x \\ln x + \\dfrac{\\sin x}{x}\\right)", "tags": ["dao-ham", "dao-ham-logarit", "ham-mu"]
    },
    {
      "id": "GT1-VD-03", "levelLabel": "Vận dụng", "topic": "Nguyên hàm",
      "title": "Nguyên hàm tích phân từng phần (đa thức nhân hàm mũ)",
      "question": "Tìm họ nguyên hàm $I = \\int x e^{2x}\\,dx$.",
      "hint": "Áp dụng quy tắc Nhất Lô - Nhì Đa - Tam Lượng - Tứ Mũ: chọn $u = x$ và $dv = e^{2x}\\,dx$.",
      "steps": [
        { "step": 1, "description": "Đặt $u = x \\implies du = dx$ và $dv = e^{2x}\\,dx \\implies v = \\dfrac{1}{2}e^{2x}$.", "math": "I = \\frac{1}{2}x e^{2x} - \\int \\frac{1}{2}e^{2x}\\,dx" },
        { "step": 2, "description": "Tính nguyên hàm còn lại và rút gọn.", "math": "I = \\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x} + C = \\frac{2x - 1}{4}e^{2x} + C" }
      ],
      "finalAnswer": "\\dfrac{2x - 1}{4}e^{2x} + C", "tags": ["nguyen-ham", "tung-phan"]
    },
    {
      "id": "GT1-VD-04", "levelLabel": "Vận dụng", "topic": "Tích phân xác định",
      "title": "Tích phân xác định dạng arctan",
      "question": "Tính tích phân $J = \\int_0^1 \\dfrac{dx}{x^2 + 1}$.",
      "hint": "Áp dụng nguyên hàm cơ bản $\\int \\dfrac{dx}{x^2 + 1} = \\arctan x + C$.",
      "steps": [
        { "step": 1, "description": "Xác định nguyên hàm của $\\dfrac{1}{x^2 + 1}$ là $\\arctan x$.", "math": "J = \\arctan x\\Big|_0^1 = \\arctan(1) - \\arctan(0)" },
        { "step": 2, "description": "Thay giá trị lượng giác ngược chuẩn.", "math": "J = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}" }
      ],
      "finalAnswer": "\\dfrac{\\pi}{4}", "tags": ["tich-phan-xac-dinh", "arctan"]
    },
    {
      "id": "GT1-VD-05", "levelLabel": "Vận dụng", "topic": "Tích phân suy rộng",
      "title": "Tích phân suy rộng hàm mũ trên [0, +∞)",
      "question": "Tính tích phân suy rộng $K = \\int_0^{+\\infty} e^{-3x}\\,dx$.",
      "hint": "Tính nguyên hàm của $e^{-3x}$ là $-\\dfrac{1}{3}e^{-3x}$, sau đó lấy giới hạn khi cận trên tiến ra $+\\infty$.",
      "steps": [
        { "step": 1, "description": "Viết theo định nghĩa tích phân suy rộng loại 1.", "math": "K = \\lim_{b \\to +\\infty} \\int_0^b e^{-3x}\\,dx = \\lim_{b \\to +\\infty} \\left[-\\frac{1}{3}e^{-3x}\\right]_0^b" },
        { "step": 2, "description": "Thay cận và dùng $\\lim_{b \\to +\\infty} e^{-3b} = 0$.", "math": "K = \\lim_{b \\to +\\infty} \\left(-\\frac{1}{3}e^{-3b} + \\frac{1}{3}\\right) = \\frac{1}{3}" }
      ],
      "finalAnswer": "\\dfrac{1}{3}", "tags": ["tich-phan-suy-rong", "ham-mu"]
    },
    {
      "id": "GT1-VDC-01", "levelLabel": "Vận dụng cao", "topic": "Giới hạn & Liên tục",
      "title": "Giới hạn triệt tiêu bậc 2 bằng khai triển Maclaurin",
      "question": "Tính giới hạn $L = \\lim_{x \\to 0} \\dfrac{\\ln(\\cos x) + \\frac{x^2}{2}}{\\sin^4 x}$.",
      "hint": "Mẫu số bậc $4$ ($\\sin^4 x \\sim x^4$); khai triển $\\cos x$ đến bậc $4$ rồi thay vào $\\ln(1 + u) = u - \\dfrac{u^2}{2} + o(u^2)$.",
      "steps": [
        { "step": 1, "description": "Khai triển $\\cos x$ đến bậc $4$ quanh $x = 0$.", "math": "\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4) = 1 + u" },
        { "step": 2, "description": "Thay $u$ vào $\\ln(1 + u) = u - \\dfrac{u^2}{2} + o(u^2)$ và giữ đến bậc $4$.", "math": "\\ln(\\cos x) = -\\frac{x^2}{2} - \\frac{x^4}{12} + o(x^4)" },
        { "step": 3, "description": "Thay vào tử số và dùng $\\sin^4 x \\sim x^4$ ở mẫu số.", "math": "L = \\lim_{x \\to 0} \\frac{-\\frac{1}{12}x^4 + o(x^4)}{x^4} = -\\frac{1}{12}" }
      ],
      "finalAnswer": "-\\dfrac{1}{12}", "tags": ["gioi-han", "maclaurin", "taylor", "vo-cung-be"]
    },
    {
      "id": "GT1-VDC-02", "levelLabel": "Vận dụng cao", "topic": "Đạo hàm & Vi phân",
      "title": "Đạo hàm cấp 2 của hàm số cho bởi phương trình tham số",
      "question": "Cho hàm số $y = y(x)$ xác định bởi $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$. Tính giá trị $y''_{xx}$ tại $t = 1$.",
      "hint": "Tính $y'_x = \\dfrac{y'_t}{x'_t}$ trước, sau đó áp dụng $y''_{xx} = \\dfrac{(y'_x)'_t}{x'_t}$.",
      "steps": [
        { "step": 1, "description": "Tính đạo hàm theo tham số $t$ của $x(t)$ và $y(t)$.", "math": "x'_t = 2t, \\quad y'_t = 3t^2 - 3 \\implies y'_x = \\frac{3}{2}t - \\frac{3}{2}t^{-1}" },
        { "step": 2, "description": "Lấy đạo hàm của $y'_x$ theo $t$ rồi chia tiếp cho $x'_t$.", "math": "y''_{xx} = \\frac{(y'_x)'_t}{x'_t} = \\frac{\\frac{3}{2} + \\frac{3}{2t^2}}{2t} = \\frac{3(t^2 + 1)}{4t^3}" },
        { "step": 3, "description": "Thay $t = 1$ vào biểu thức $y''_{xx}$.", "math": "y''_{xx}(1) = \\frac{3(1 + 1)}{4 \\cdot 1^3} = \\frac{3}{2}" }
      ],
      "finalAnswer": "\\dfrac{3}{2}", "tags": ["dao-ham-cap-cao", "ham-tham-so"]
    },
    {
      "id": "GT1-VDC-03", "levelLabel": "Vận dụng cao", "topic": "Nguyên hàm",
      "title": "Tích phân từng phần lặp hai lần (hàm mũ nhân lượng giác)",
      "question": "Tìm họ nguyên hàm $I = \\int e^{2x}\\sin(3x)\\,dx$.",
      "hint": "Tích phân từng phần lặp 2 lần (giữ nhất quán $u$ là hàm lượng giác, $dv = e^{2x}\\,dx$) rồi giải phương trình tìm $I$.",
      "steps": [
        { "step": 1, "description": "Lần 1: đặt $u = \\sin(3x), dv = e^{2x}\\,dx$.", "math": "I = \\frac{1}{2}e^{2x}\\sin(3x) - \\frac{3}{2}\\int e^{2x}\\cos(3x)\\,dx" },
        { "step": 2, "description": "Lần 2: tính $J = \\int e^{2x}\\cos(3x)\\,dx$ với $u = \\cos(3x), dv = e^{2x}\\,dx$.", "math": "J = \\frac{1}{2}e^{2x}\\cos(3x) + \\frac{3}{2}I" },
        { "step": 3, "description": "Thay $J$ vào $I$ và giải phương trình bậc nhất theo $I$.", "math": "\\frac{13}{4}I = \\frac{e^{2x}}{4}\\big(2\\sin(3x) - 3\\cos(3x)\\big) \\implies I = \\frac{e^{2x}}{13}\\big(2\\sin(3x) - 3\\cos(3x)\\big) + C" }
      ],
      "finalAnswer": "\\dfrac{e^{2x}}{13}\\big(2\\sin(3x) - 3\\cos(3x)\\big) + C", "tags": ["nguyen-ham", "tung-phan-lap"]
    },
    {
      "id": "GT1-VDC-04", "levelLabel": "Vận dụng cao", "topic": "Tích phân xác định",
      "title": "Tích phân xác định đối xứng cận King Property",
      "question": "Tính tích phân $J = \\int_0^{\\pi/2} \\dfrac{\\sin x}{\\sin x + \\cos x}\\,dx$.",
      "hint": "Đặt $t = \\dfrac{\\pi}{2} - x$ để thu được một tích phân bằng $J$ có tử là $\\cos t$, sau đó cộng hai tích phân lại.",
      "steps": [
        { "step": 1, "description": "Đặt $t = \\dfrac{\\pi}{2} - x \\implies dx = -dt$, đổi cận $0 \\to \\frac{\\pi}{2}$ và $\\frac{\\pi}{2} \\to 0$.", "math": "J = \\int_0^{\\pi/2} \\frac{\\cos t}{\\cos t + \\sin t}\\,dt = \\int_0^{\\pi/2} \\frac{\\cos x}{\\sin x + \\cos x}\\,dx" },
        { "step": 2, "description": "Cộng hai biểu thức của $J$ với nhau.", "math": "2J = \\int_0^{\\pi/2} \\frac{\\sin x + \\cos x}{\\sin x + \\cos x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}" },
        { "step": 3, "description": "Chia hai vế cho $2$ để tìm $J$.", "math": "J = \\frac{\\pi}{4}" }
      ],
      "finalAnswer": "\\dfrac{\\pi}{4}", "tags": ["tich-phan-xac-dinh", "doi-bien-doi-xung"]
    },
    {
      "id": "GT1-VDC-05", "levelLabel": "Vận dụng cao", "topic": "Tích phân suy rộng",
      "title": "Tích phân suy rộng kết hợp từng phần và giới hạn L'Hospital",
      "question": "Tính tích phân suy rộng $K = \\int_0^{+\\infty} x e^{-2x}\\,dx$.",
      "hint": "Dùng tích phân từng phần với $u = x$, $dv = e^{-2x}\\,dx$ rồi dùng $\\lim_{b \\to +\\infty} b e^{-2b} = 0$.",
      "steps": [
        { "step": 1, "description": "Tìm nguyên hàm bằng tích phân từng phần ($u = x$, $dv = e^{-2x}\\,dx$).", "math": "\\int x e^{-2x}\\,dx = -\\frac{2x + 1}{4}e^{-2x} + C" },
        { "step": 2, "description": "Thay cận trên $[0, b]$ và dùng L'Hospital: $\\lim_{b \\to +\\infty} \\dfrac{2b+1}{e^{2b}} = 0$.", "math": "K = \\lim_{b \\to +\\infty} \\left(-\\frac{2b + 1}{4e^{2b}} + \\frac{1}{4}\\right) = \\frac{1}{4}" }
      ],
      "finalAnswer": "\\dfrac{1}{4}", "tags": ["tich-phan-suy-rong", "tung-phan", "lhospital"]
    }
  ];

  // Bộ chuyển đổi tự động nạp cả 20 bài vào Tab Tra cứu & Tab Flashcard của Giải tích 1
  for (const ex of RAW_EXERCISES) {
    const stepsHtml = ex.steps
      .map(s => `<div><strong>B${s.step}:</strong> ${s.description} $$${s.math}$$</div>`)
      .join('');

    gt1.formulas.push({
      title: `[${ex.levelLabel} • ${ex.topic}] ${ex.title} (${ex.id})`,
      latex: `<div class="text-left text-xs sm:text-sm space-y-2">
        <div class="font-semibold text-slate-900 dark:text-white">${ex.question}</div>
        <div class="text-sky-700 dark:text-sky-300"><strong>Gợi ý:</strong> ${ex.hint}</div>
        <div class="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">${stepsHtml}</div>
        <div class="pt-1 font-bold text-emerald-700 dark:text-emerald-400">Đáp số: $${ex.finalAnswer}$</div>
      </div>`,
      note: `Mức độ: ${ex.levelLabel} • Chủ đề: ${ex.topic} • Từ khóa: ${(ex.tags || []).join(', ')}`
    });

    gt1.flashcards.push({
      front: `<div class="space-y-2">
        <div class="text-xs font-semibold text-sky-600 dark:text-sky-400">${ex.id} • ${ex.levelLabel} • ${ex.topic}</div>
        <div>${ex.question}</div>
        <div class="text-xs font-normal text-slate-500 dark:text-slate-400 pt-1">💡 Gợi ý: ${ex.hint}</div>
      </div>`,
      back: `<div class="space-y-2 text-sm">
        <div><strong>Đáp số:</strong> $$${ex.finalAnswer}$$</div>
        <div class="text-xs text-sky-100 text-left space-y-1">
          ${ex.steps.map(s => `<div>• <strong>B${s.step}:</strong> ${s.description}</div>`).join('')}
        </div>
      </div>`
    });
  }
})();

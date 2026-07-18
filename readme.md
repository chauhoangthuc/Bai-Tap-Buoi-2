# 🌌 Hoàng Thúc. - Personal Portfolio

![Portfolio Status](https://img.shields.io/badge/Status-All_Systems_Operational-4df0e1?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-HTML5_%7C_CSS3_%7C_Vanilla_JS-blue?style=for-the-badge)

Đây là trang web Portfolio cá nhân được thiết kế theo phong cách **"Cold Dark Mode"** mang đậm chất kỹ thuật hệ thống. Trang web phục vụ mục đích trưng bày các dự án, kỹ năng chuyên môn và kiến trúc hệ thống của một sinh viên Kỹ thuật Phần mềm / Kỹ sư Backend & AI Intern.

---

## 🚀 Tính năng nổi bật (Features)

- **Single-Page Application (SPA) Mượt Mà:** Điều hướng toàn trang bằng hệ thống Anchor Links kết hợp `smooth-scrolling`, mang lại trải nghiệm liền mạch không gián đoạn.
- **Pure CSS Art & Đồ Họa Code:** Tối ưu hóa hiệu suất load trang bằng cách **loại bỏ hoàn toàn ảnh thumbnail tĩnh** của dự án. Thay vào đó, sử dụng kỹ thuật CSS Art và Gradient để vẽ các màn hình Terminal, Blueprint kiến trúc và luồng dữ liệu ngay trên trình duyệt.
- **Hệ Thống Tương Tác Cục Bộ (Local Storage):** Nút thả sao (Like Button) và hệ thống chuyển đổi Giao diện (Dark/Light Theme) được lưu trữ trạng thái bằng `localStorage` của trình duyệt.
- **Responsive Design:** Tối ưu hóa hiển thị 100% trên cả thiết bị di động và máy tính bàn với CSS Flexbox & CSS Grid.

---

## 🛠 Kỹ năng chuyên môn (Tech Stack Showcased)

Danh mục kỹ năng được trình bày dưới dạng Grid Layout với hiệu ứng thẻ bài (Card UI) chi tiết:

- **Backend & Architecture:** Java, Spring Boot, Docker.
- **OOP & Core Systems:** C++ (Nghiên cứu kiến trúc, quản lý bộ nhớ & Lập trình hướng đối tượng chuyên sâu).
- **Data & Automation:** Python, n8n, Playwright.
- **Frontend & Version Control:** JavaScript (DOM Manipulation), Git/GitHub.

---

## 💻 Dự án tiêu biểu (Highlighted Projects)

1.  **Heritage Tree Project:**
    - _Mô tả:_ Ứng dụng web tích hợp cơ chế phát triển cộng đồng realtime.
    - _Stack:_ Java, Spring Boot, WebSocket.
    - _UI Trick:_ Thẻ dự án hiển thị mô phỏng Terminal Log đang khởi động kết nối WebSocket bằng CSS thuần.
2.  **Data Automation Pipeline:**
    - _Mô tả:_ Hệ thống crawl và phân tích dữ liệu tương tác tự động.
    - _Stack:_ Python, n8n, Playwright.
    - _UI Trick:_ Giao diện thẻ mô phỏng luồng dữ liệu mạng (Data Flow) và trạng thái quét data của Bot Playwright.
3.  **OOP Concepts with C++:**
    - _Mô tả:_ Nghiên cứu và ứng dụng lập trình hướng đối tượng chuyên sâu.
    - _Stack:_ C++, System Architecture.
    - _UI Trick:_ Hiển thị nền giấy nháp kỹ thuật (Blueprint Dots) cùng cú pháp hàm thuần ảo (Pure Virtual Function) trong C++.

---

## 🪄 Bí mật vũ trụ (Easter Egg)

Trang web chứa một tính năng ẩn (Easter Egg) mô phỏng lại vũ trụ không gian ba chiều:

- **Cách kích hoạt:** Click vào biểu tượng **"Đũa thần"** trên thanh Menu Navigation.
- **Hiệu ứng:**
  - Kích hoạt chuỗi `smooth transition` đẩy toàn bộ nội dung trang web chính mờ dần và trượt xuống dưới (Scale & Translate).
  - Phủ lên màn hình hiệu ứng rèm Cực Quang (Aurora Curtain) uốn lượn đa lớp sử dụng `color-dodge` và `mix-blend-mode`.
  - Khởi tạo bầu trời hơn 100 vì sao tĩnh lấp lánh ngẫu nhiên.
  - Vòng lặp JavaScript liên tục bắn ra các dải sao băng xé toạc màn hình, kết thúc bằng một vụ nổ ánh sáng (Burst Animation) ở cuối chu kỳ rơi.

---

## ⚙️ Cài đặt & Khởi chạy (How to run)

Dự án sử dụng HTML/CSS/JS thuần, không yêu cầu cài đặt framework hay Node.js.

1. Clone repository này về máy.
2. Đảm bảo cấu trúc thư mục như sau:
   ```text
   📦 portfolio
   ┣ 📂 assets
   ┃ ┣ 📂 img      # Chứa các icon (cpp.png, java.png, n8n.png,...)
   ┃ ┗ 📂 js
   ┃   ┗ 📜 main.js # Xử lý Like, Theme, Easter Egg
   ┣ 📜 index.html
   ┗ 📜 style.css
   ```

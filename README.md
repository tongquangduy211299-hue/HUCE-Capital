# HUCE Capital

Công cụ hỗ trợ phân tích hiệu quả sử dụng vốn của doanh nghiệp xây dựng. Sản phẩm thuộc đề tài nghiên cứu khoa học sinh viên KT-2026-03.

[Mở website đang công bố](https://huce-capital.alert-cat-6513.chatgpt.site/) · [Xem hướng dẫn theo từng menu](HUCE_Capital_Huong_dan_theo_menu.pdf)

## Chạy trên máy cá nhân

1. Tải kho về máy và giải nén nếu tải dạng ZIP.
2. Mở `index.html` bằng Chrome hoặc Edge. Tệp này tương ứng với `HUCE_Capital.html` trong bản hướng dẫn PDF.
3. Dùng ví dụ Minh An, tra cứu theo mã hoặc nhập số liệu của một doanh nghiệp. Tải báo cáo trước khi đóng hoặc tải lại trang.

Trang chạy trực tiếp trong trình duyệt. Không cần máy chủ riêng, khóa API, cài thư viện hay tải thêm Excel để mở trang. Dữ liệu người dùng tự nhập chỉ dùng trong phiên đang mở.

## Tệp trong kho

| Tệp | Công dụng |
|---|---|
| `index.html` | Toàn bộ giao diện, mã xử lý, hình ảnh và dữ liệu tham chiếu |
| `HUCE_Capital_Huong_dan_theo_menu.pdf` | Tài liệu sử dụng 11 trang |
| `kiem-tra.cjs` | Kiểm tra các kết quả mẫu bằng Node.js |
| `CONTRIBUTING.md` | Phân công, kiểm tra và gửi thay đổi cho giảng viên duyệt |
| `.gitignore` | Hạn chế đưa nhầm tệp cá nhân, bản xuất và cấu hình lên kho |

## Dữ liệu và phạm vi

Bản đầu gồm 40 mã trong giai đoạn 2019–2025 với 277 quan sát chính. Phân tích ROE theo mẫu cân bằng dùng 35 doanh nghiệp. Minh An là dữ liệu giả định. Khi sử dụng số liệu có cảnh báo, đối chiếu với báo cáo tài chính và kiểm tra mục **Mẫu nghiên cứu**. Kết quả mô phỏng phụ thuộc vào đầu vào và giả định.

Các mốc đối chiếu nằm trong [hướng dẫn đóng góp](CONTRIBUTING.md). Tệp kiểm tra giúp phát hiện thay đổi ngoài dự kiến khi sửa mã. Nhóm vẫn cần đối chiếu bằng Excel độc lập và thực hiện hai nghiên cứu tình huống trong báo cáo.

## Bản công khai

Kho này dùng để phối hợp chỉnh sửa. Gộp thay đổi vào `main` chưa làm thay đổi website đang công bố. Giảng viên chọn phiên bản đã duyệt và cập nhật qua ChatGPT Sites để tiếp tục dùng đường dẫn và mã QR hiện có.

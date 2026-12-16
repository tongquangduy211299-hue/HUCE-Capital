# Hướng dẫn cùng sửa HUCE Capital

## Mỗi thay đổi dùng một nhánh riêng

1. Lấy phiên bản mới nhất của `main`. Thống nhất ai sửa phần nào trước khi bắt đầu.
2. Tạo nhánh riêng cho việc đang làm, ví dụ `sv01/giao-dien` hoặc `sv02/kiem-tra-roe`. Thầy cũng có thể dùng nhánh riêng.
3. Mở thư mục bằng VS Code hoặc Codex. Sửa `index.html` và tránh định dạng lại toàn bộ tệp vì các thành viên khác cũng đang sửa.
4. Thử trên máy, lưu thay đổi bằng commit và đẩy nhánh lên GitHub. Tạo pull request vào `main`, ghi rõ nội dung sửa, lý do và kết quả kiểm tra.
5. Giảng viên xem phần thay đổi rồi quyết định gộp. Nếu hai người sửa cùng một đoạn, đối chiếu cả hai phiên bản, xử lý xung đột và chạy lại kiểm tra trước khi gộp.

Đây là quy ước làm việc của nhóm. Quyền bắt buộc duyệt trên GitHub phụ thuộc vào cấu hình kho.

## Tìm nhanh trong mã

| Muốn sửa | Từ khóa để tìm trong index.html |
|---|---|
| Màu sắc và giao diện | `<style>`, `hero`, `overview` |
| Doanh nghiệp minh họa | `const demo=` |
| Dữ liệu 40 mã | `const researchDB=`, `const years=`, `const rows=` |
| Tính tỷ số, trung vị và ROE gộp | `calc`, `sample`, `roll` |
| Mô phỏng và kiểm tra L40 | `cases`, `study` |
| Đọc và xuất Excel | `parsebook`, `makebook` |

## Kiểm tra trước khi gửi

Mở trang ở cửa sổ rộng và hẹp. Kiểm tra tra cứu, nhập liệu, tính toán, tải Excel và in PDF. Với dữ liệu giai đoạn 2019–2025, kiểm tra các mốc sau.

- Minh An có ROE 8,00%. Trung vị nhóm vừa cả kỳ là 4,49%.
- Rút ngắn kỳ thu tiền của Minh An 10 ngày cho kết quả 27,40 tỷ đồng vốn thu hồi sớm và 2,19 tỷ đồng lãi vay có thể tiết kiệm trong một năm theo giả định mẫu.
- Trên 35 mã, ROE gộp tăng 4,24 điểm phần trăm và trung vị tăng 0,19 điểm. ROE tăng ở 18 mã. Bỏ L40 thì mức tăng gộp còn 2,46 điểm.
- Nhập vốn chủ sở hữu bằng 0 phải có cảnh báo. Tệp Excel phân tích có 8 trang tính.

Nếu máy có Node.js 20 trở lên, có thể chạy `node kiem-tra.cjs` từ thư mục này để kiểm tra nhanh một số mốc. Các thao tác trên giao diện cần thử riêng.

## Cập nhật dữ liệu và xuất bản

- Khi điều chỉnh dữ liệu, ghi nguồn, mã, năm, lý do và so sánh trước/sau. Nhờ người thứ hai kiểm tra lại bằng Excel độc lập trước khi cập nhật mốc kiểm thử.
- Không đưa vào kho tài khoản, khóa truy cập, báo cáo có nhận xét riêng hoặc số liệu nội bộ của doanh nghiệp. Kiểm tra nội dung tệp trước khi gửi.
- Người phụ trách xuất bản lấy `index.html` đã duyệt, cập nhật tệp `dist/index.html` trong dự án Sites hiện có, xem trước, kiểm tra và xuất bản lại đúng website. Giữ cấu hình dự án Sites ở nơi quản lý bản công khai.

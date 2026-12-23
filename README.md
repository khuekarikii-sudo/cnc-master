# CNC MASTER — gói học tập PWA v1.1

## Những gì có trong gói
- Lộ trình 30 ngày nhập môn CNC phay và tiện. Mỗi ngày có mục tiêu, nội dung trọng tâm, ví dụ và bài tập tự đánh giá.
- Thư viện khái niệm thiết bị; ảnh máy phay minh họa và sơ đồ trục phay/tiện dạng vector.
- G-code Studio: ví dụ và nhận diện tọa độ XY với G00/G01, G90/G91 ở mức nhập môn; cảnh báo G02/G03, G20, tọa độ Z và một số mã ngoài phạm vi mô phỏng.
- Mô phỏng đường chạy dao 2D XY cơ bản; cảnh báo điểm ngoài vùng phôi.
- Bài kiểm tra 10 câu ngày 1; lưu tiến độ và ghi chú từng ngày trên thiết bị; tìm kiếm bài học; xuất/nhập bản sao lưu JSON.
- PWA có manifest và service worker phiên bản v1.2 để lưu các tệp cốt lõi khi được triển khai qua HTTPS; cache chỉ xóa cache mang tiền tố CNC MASTER, không xóa cache ứng dụng khác trên cùng domain.

## Cách mở trên điện thoại và máy tính
**Cách dùng như ứng dụng (khuyến nghị):** triển khai toàn bộ nội dung thư mục lên một hosting HTTPS (ví dụ GitHub Pages). Mở đường dẫn bằng Chrome/Edge, chọn menu trình duyệt → Cài đặt ứng dụng / Thêm vào màn hình chính. Sau lần tải trang đầu tiên thành công, service worker sẽ lưu các tài nguyên cốt lõi để dùng offline.

**Mở trực tiếp:** có thể mở `index.html` để xem trên máy tính; một số trình duyệt điện thoại hạn chế lưu trữ hoặc tài nguyên khi mở file cục bộ. PWA/offline không hoạt động đầy đủ từ `file://`.

## APK Android
Gói này **không chứa APK đã biên dịch**. Thư mục `android-wrapper` chỉ là mã nguồn khung Android tham khảo; muốn tạo APK cần môi trường Android SDK/Gradle và phải build, cài thử trên thiết bị. Không coi ZIP này là APK.

## Giới hạn bắt buộc phải hiểu
- Giáo trình 30 ngày là chương trình nhập môn có khung nội dung; không thay thế khóa thực hành có máy thật và người hướng dẫn.
- Mô phỏng chỉ vẽ đường XY cho tọa độ tuyến tính G00/G01. Chưa hỗ trợ cung G02/G03, chu trình, bù dao, macro, va chạm 3D, động học, tốc độ cắt hay kiểm chứng cú pháp theo từng hệ.
- Bộ phân tích không phải bộ kiểm tra chương trình CNC công nghiệp. Không dùng kết quả để quyết định chạy máy thật.
- Ảnh máy phay là ảnh minh họa; sơ đồ trục là hình khái niệm, không phải bản vẽ của một model máy cụ thể.
- Tiến độ lưu cục bộ trên từng trình duyệt/thiết bị, chưa đồng bộ đám mây.

## An toàn
Chỉ thực hành máy thật khi đã được đào tạo, có người đủ năng lực giám sát, dùng manual đúng model và tuân thủ quy trình xưởng. Luôn kiểm tra gá đặt, dao, offset, giới hạn hành trình, cửa bảo vệ, E-stop và chạy thử theo quy trình được phê duyệt. Không dùng mô phỏng này làm căn cứ duy nhất để chạy máy.

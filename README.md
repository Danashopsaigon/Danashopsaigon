# DANA SHOP SAIGON

Website danh mục sản phẩm và báo giá của DANA SHOP SAIGON. Frontend là HTML/CSS/JavaScript tĩnh; dữ liệu sản phẩm, tài khoản quản trị và media được lưu trong Supabase.

## Chức năng

- Danh mục sản phẩm, tìm kiếm, lọc theo nhóm và 4 mức giá.
- Quản trị sản phẩm, nhóm hàng, giá và ảnh.
- Bộ ảnh sản phẩm tối đa 12 ảnh/sản phẩm; ảnh cũ vẫn tương thích qua `image_url`, ảnh mới lưu trong `image_urls`.
- Tải ảnh hàng loạt theo mã sản phẩm.
- Banner ảnh nhiều trang hoặc video lặp, có tuỳ chọn hiển thị toàn ảnh / lấp đầy khung và vị trí.
- Báo giá chia sẻ theo mức giá, danh mục và từ khoá; hỗ trợ in bảng giá.
- Phân quyền chủ cửa hàng / quản trị viên bằng Supabase Auth và RLS.

## Quản lý ảnh sản phẩm

- Tải ảnh trong màn hình Thêm/Sửa sản phẩm để thêm tối đa 12 ảnh.
- Tải ảnh hàng loạt: đặt tên file theo mã sản phẩm (cột mã như `p1`), ví dụ `p1.jpg`, `p1-2.jpg`, `p1-3.jpg`. Có thể dùng UUID của sản phẩm thay cho mã.
- Ảnh hàng loạt được thêm vào bộ ảnh hiện tại, không ghi đè ảnh cũ.
- Định dạng: JPG, PNG, WEBP; tối đa 5 MB mỗi ảnh.

## Banner và video

- Banner hỗ trợ tối đa 12 ảnh, mỗi ảnh tối đa 5 MB.
- Video banner hỗ trợ MP4/WEBM tối đa 45 MB theo giới hạn bucket hiện tại.
- Video trên 6 MB dùng TUS resumable upload để có tiến trình và tự thử lại khi mạng chập chờn.
- Bucket `dana-products` cho phép JPG, PNG, WEBP, MP4, WEBM; giới hạn bucket 45 MB. Giới hạn toàn dự án của Supabase (nếu thấp hơn) vẫn có thể được ưu tiên.

## Báo giá

- Chọn một trong các mức Giá lẻ, Giá sỉ, Giá buôn hoặc Giá đại lý.
- Có thể lọc thêm danh mục/từ khoá, sau đó chọn Sao chép link báo giá hoặc In bảng giá.
- Link báo giá là link công khai, mang theo mức giá và bộ lọc; không phải liên kết riêng tư có mật khẩu.

## Tài khoản quản trị

- Người dùng phải được tạo trước trong Supabase Authentication.
- Chủ cửa hàng đăng nhập website, mở Quản trị → Quản lý tài khoản & phân quyền.
- Lấy User ID (UUID) của tài khoản ở Supabase Dashboard → Authentication → Users, nhập cùng email để cấp quyền.
- Chỉ tài khoản có role `owner` mới thấy khu vực quản lý quyền. Quản trị viên không thể tự cấp quyền cho mình.
- Chính sách RLS bảo vệ bảng `admin_profiles`; hàm kiểm tra chủ cửa hàng nằm trong schema riêng `private`, không công khai qua Data API.

## Cấu trúc dữ liệu

- `public.products`: sản phẩm, giá, ảnh bìa và `image_urls text[]`.
- `public.site_settings`: nội dung trang chủ, banner và thông tin liên hệ.
- `public.admin_profiles`: quyền `owner` / `admin`.
- Storage bucket: `dana-products`.

## Ghi chú vận hành

- Không đưa Supabase service-role key vào frontend. Website chỉ dùng publishable key.
- Sao lưu dữ liệu trước khi nhập Excel/CSV hàng loạt.
- Sau khi cập nhật mã nguồn trên nhánh chính, kiểm tra lại trang và thử đăng nhập quản trị, tải ảnh, cập nhật giá trước khi thông báo hoàn tất.

# BÀI 05 – XÂY DỰNG API QUẢN LÝ CÔNG VIỆC

## 1. Thông tin bài tập

- **Họ và tên:** TRẦN QUỐC HUY
- **Lớp:** CĐ-CNTT18A
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên dự án:** QuanlyCV
- **Công nghệ:** Node.js, Express.js, MongoDB, Mongoose, Postman.

## 2. Giới thiệu

Xây dựng hệ thống API quản lý các công việc hằng ngày.

Mỗi công việc gồm:
- Tiêu đề.
- Mô tả.
- Thời hạn.
- Mức độ ưu tiên.
- Trạng thái công việc.

Dữ liệu được lưu trữ trên MongoDB và trao đổi thông qua định dạng JSON.

## 3. Cấu trúc thư mục

```text
QuanlyCV/
│
├── config/
│   └── db.js
│
├── models/
│   └── Task.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 4. Các lệnh thực hiện

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt thư viện

```bash
npm install express mongoose dotenv cors
```

### Bước 3: Cài đặt Nodemon

```bash
npm install --save-dev nodemon
```

### Bước 4: Chạy chương trình

```bash
npm install
npm run dev
```

### Bước 5: Truy cập ứng dụng

```text
http://localhost:3000
```

## 5. Các API đã xây dựng

| Phương thức | Endpoint | Chức năng |
|---|---|---|
| GET | /api/tasks | Lấy danh sách công việc |
| GET | /api/tasks/:id | Xem chi tiết |
| POST | /api/tasks | Thêm công việc |
| PUT | /api/tasks/:id | Cập nhật công việc |
| DELETE | /api/tasks/:id | Xóa công việc |
| GET | /api/tasks?status=completed | Lọc công việc hoàn thành |
| GET | /api/tasks?priority=high | Lọc công việc ưu tiên cao |

## 6. Kiểm thử bằng Postman

Đã xây dựng các trường hợp kiểm thử:

1. Lấy danh sách công việc.
2. Xem chi tiết công việc.
3. Thêm công việc mới.
4. Cập nhật công việc.
5. Xóa công việc.
6. Lọc theo trạng thái.
7. Lọc theo mức độ ưu tiên.
8. Kiểm tra dữ liệu không hợp lệ.
9. Kiểm tra ID không tồn tại.

### Các mã trạng thái HTTP

| Mã | Ý nghĩa |
|---|---|
| 200 | Thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 404 | Không tìm thấy dữ liệu |
| 500 | Lỗi máy chủ |

## 7. Kết nối cơ sở dữ liệu

Sử dụng MongoDB Atlas để lưu trữ dữ liệu.

Tên database: `quanlycv`

Tên collection: `tasks`

Các trường dữ liệu gồm:
- title
- description
- dueDate
- priority
- status
- createdAt
- updatedAt

## 8. Hình ảnh minh chứng chạy trên máy cá nhân

Bổ sung hình ảnh vào thư mục `images/`.

Các hình ảnh cần có:

| Tên ảnh | Nội dung |
|---|---|
| 01.png | Server chạy localhost:3000 |
| 02.png | Postman lấy danh sách công việc |
| 03.png | Postman thêm công việc |
| 04.png | Postman xem chi tiết |
| 05.png | Postman cập nhật công việc |
| 06.png | Postman xóa công việc |
| 07.png | Postman lọc theo trạng thái |
| 08.png | Postman lọc theo ưu tiên |
| 09.png | Postman kiểm tra dữ liệu không hợp lệ |

## 9. Triển khai ứng dụng trên Render

Sử dụng Render để triển khai API miễn phí.

### Các bước triển khai

1. Đưa mã nguồn lên GitHub.
2. Truy cập https://render.com/
3. Đăng nhập bằng tài khoản GitHub.
4. Chọn New → Web Service.
5. Kết nối repository chứa dự án.
6. Cấu hình:

| Thuộc tính | Giá trị |
|---|---|
| Name | quanlycv |
| Language | Node |
| Root Directory | NodeJS/Bai05/QuanlyCV |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

### Link triển khai

- **Link ứng dụng: https://bai05-quanlycv.onrender.com

## 10. Kết luận

Qua bài thực hành, em đã xây dựng được hệ thống API quản lý công việc hằng ngày bằng Node.js và Express.js.

Ứng dụng có đầy đủ chức năng thêm, xem, sửa, xóa và lọc công việc. Dữ liệu được lưu trữ trong MongoDB Atlas.

Các API được kiểm thử bằng Postman, sử dụng mã trạng thái HTTP phù hợp và trao đổi dữ liệu dưới dạng JSON.

Bài thực hành giúp em hiểu rõ hơn về cách xây dựng REST API, tổ chức mã nguồn theo mô hình Models – Controllers – Routes và triển khai ứng dụng trên môi trường Internet.
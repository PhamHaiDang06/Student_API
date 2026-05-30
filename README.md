# API Quản Lý Sinh Viên (Student Management API)

Dự án xây dựng RESTful API quản lý sinh viên sử dụng **Node.js**, **Express** và hệ quản trị cơ sở dữ liệu **MySQL** (triển khai trên nền tảng Aiven Cloud).

---

## Các Công Nghệ Sử Dụng

* **Nền tảng:** Node.js
* **Framework Backend:** Express.js
* **Database:** MySQL (Aiven Cloud Database)
* **Thư viện chính:** `express`, `mysql2`, `dotenv`
* **Công cụ test API:** Postman / Thunder Client

---

## Hướng Dẫn Cài Đặt (Setup)

1. Clone repository về máy:
```bash
git clone <Link-Repo-Của-Bạn>
cd Student_API

2. Cài các thư viện cần thiết:
npm install express mysql2 dotenv

3. Thêm 1 file .env vào thư mục gốc, cấu trúc file .env như sau:
DB_HOST=mysql-294bdb6f-st-5cff.c.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=<Nhập_mật_khẩu_database_vào_đây>
DB_NAME=defaultdb
DB_PORT=13469
PORT=3000

4. Khởi chạy:
node app.js

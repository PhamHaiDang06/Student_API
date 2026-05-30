# API Quản Lý Sinh Viên (Student Management API)
# Hướng Dẫn Cài Đặt (Setup)

1. Clone repository về máy:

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

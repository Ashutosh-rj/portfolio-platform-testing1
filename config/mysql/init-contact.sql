CREATE DATABASE IF NOT EXISTS contact_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'contact_user'@'%' IDENTIFIED BY 'contact_pass_123';
GRANT ALL PRIVILEGES ON contact_db.* TO 'contact_user'@'%';
FLUSH PRIVILEGES;

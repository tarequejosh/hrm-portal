#!/bin/bash

# MySQL root credentials
MYSQL_USER="root"
MYSQL_PASS=""  # Empty password for local development

# Database and user details
DB_NAME="hrm_job_service"
DB_USER="hrm_user"
DB_PASS="hrm_password"

# Create database and user
sudo mysql -u"$MYSQL_USER" <<EOF
CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$DB_USER'@'localhost' IDENTIFIED WITH mysql_native_password BY '$DB_PASS';
GRANT ALL PRIVILEGES ON $DB_NAME.* TO '$DB_USER'@'localhost';
FLUSH PRIVILEGES;
EOF

echo "Database setup complete. Please update the password in the script with your actual MySQL root password."

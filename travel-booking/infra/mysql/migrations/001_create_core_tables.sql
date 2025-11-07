CREATE DATABASE IF NOT EXISTS travel;
USE travel;

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  name VARCHAR(255),
  phone VARCHAR(20),
  role ENUM('user','agent','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE travel_providers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(255),
  config JSON,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE products (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  provider_id BIGINT NOT NULL,
  product_type ENUM('flight','hotel','car','bus','train','activity') NOT NULL,
  external_id VARCHAR(255),
  raw_payload JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (provider_id) REFERENCES travel_providers(id)
);

CREATE TABLE bookings (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT,
  booking_reference VARCHAR(64) UNIQUE,
  provider_booking_ref VARCHAR(128),
  total_amount DECIMAL(12,2),
  currency VARCHAR(10),
  status ENUM('pending','confirmed','cancelled','refunded') DEFAULT 'pending',
  booking_payload JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE booking_passengers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  dob DATE,
  pax_type ENUM('adult','child','infant'),
  passport_number VARCHAR(50),
  seat_info JSON,
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

CREATE TABLE payments (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT,
  provider ENUM('razorpay','stripe','none'),
  provider_payment_id VARCHAR(128),
  amount DECIMAL(12,2),
  currency VARCHAR(10),
  status ENUM('initiated','success','failed','refunded') DEFAULT 'initiated',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

CREATE TABLE audit_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  entity_type VARCHAR(50),
  entity_id BIGINT,
  action VARCHAR(50),
  payload JSON,
  performed_by BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

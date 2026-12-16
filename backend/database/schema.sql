CREATE DATABASE IF NOT EXISTS praise_engineering
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE praise_engineering;

CREATE TABLE IF NOT EXISTS machine_categories (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL,
  title VARCHAR(160) NOT NULL,
  description VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_machine_categories_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS machines (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(160) NOT NULL,
  description VARCHAR(1000) NOT NULL,
  accessories VARCHAR(500) NOT NULL,
  image_key VARCHAR(120) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  UNIQUE KEY uq_machines_slug (slug),
  CONSTRAINT fk_machines_category
    FOREIGN KEY (category_id) REFERENCES machine_categories(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS machine_specs (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  machine_id INT NOT NULL,
  label VARCHAR(120) NOT NULL,
  value VARCHAR(250) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_machine_specs_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS enquiries (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(180) NULL,
  machine_id INT NULL,
  machine_name VARCHAR(180) NOT NULL,
  message VARCHAR(2000) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'New',
  notes VARCHAR(1000) NULL,
  created_at DATETIME(6) NOT NULL,
  KEY ix_enquiries_status (status),
  KEY ix_enquiries_created_at (created_at),
  CONSTRAINT fk_enquiries_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS site_settings (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  whatsapp_number VARCHAR(32) NOT NULL,
  phone_display VARCHAR(64) NOT NULL,
  email VARCHAR(180) NOT NULL,
  workshop_address VARCHAR(400) NOT NULL,
  factory_address VARCHAR(400) NOT NULL,
  working_hours VARCHAR(160) NOT NULL,
  region VARCHAR(160) NOT NULL,
  maps_url VARCHAR(500) NOT NULL,
  updated_at DATETIME(6) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  password_hash VARCHAR(200) NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'Admin',
  created_at DATETIME(6) NOT NULL,
  UNIQUE KEY uq_admin_users_username (username)
) ENGINE=InnoDB;

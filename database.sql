CREATE DATABASE IF NOT EXISTS eashita_portfolio;
USE eashita_portfolio;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  tech_stack VARCHAR(500) NOT NULL,
  project_link VARCHAR(255) DEFAULT '#',
  image_path VARCHAR(100) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, tech_stack, project_link, image_path) VALUES
('Plan Karo – Safar YadoonKa',
 'A full-stack travel booking platform with a responsive interface, MySQL records for user and booking data, interactive destination browsing using OpenStreetMap, travel package booking, hotel reservations and custom itinerary creation.',
 'HTML, CSS, JavaScript, PHP, MySQL, Bootstrap, OpenStreetMap API', '#', 'plan-karo'),
('Chocolate Mart – E-Commerce Website',
 'A responsive frontend e-commerce website concept for chocolates, cakes and related products, with product browsing, a cart interface and delivery order tracking functionality.',
 'HTML, CSS, JavaScript', '#', 'chocolate-mart'),
('WellMind – AI-Powered Mental Wellness Tracker',
 'A wellness tracker project featuring an AI-powered emotional companion, mood history, weekly summaries, wellness insights, charts, meditation, voice notes, journaling and interactive activities.',
 'HTML, CSS, Bootstrap 5, JavaScript, Python Flask, MySQL, OpenAI API', '#', 'wellmind');

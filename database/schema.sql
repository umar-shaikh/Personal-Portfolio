-- Umar Shaikh Portfolio Database Schema
-- Run this in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS umar_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE umar_portfolio;

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  tech_stack VARCHAR(500) NOT NULL,
  github_url VARCHAR(500),
  live_url VARCHAR(500),
  image_path VARCHAR(500),
  category VARCHAR(100) NOT NULL,
  status ENUM('active', 'archived') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Resume table
CREATE TABLE IF NOT EXISTS resume (
  id INT AUTO_INCREMENT PRIMARY KEY,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size INT NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  proficiency INT DEFAULT 80,
  icon VARCHAR(50),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Admin users table (for simple auth)
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default skills
INSERT INTO skills (name, category, proficiency, icon, display_order) VALUES
-- Languages
('PHP', 'Language', 90, 'fab fa-php', 1),
('JavaScript', 'Language', 85, 'fab fa-js', 2),
('TypeScript', 'Language', 80, 'fab fa-js', 3),
('Python', 'Language', 75, 'fab fa-python', 4),
('Java', 'Language', 70, 'fab fa-java', 5),
('HTML/CSS', 'Language', 95, 'fab fa-html5', 6),
('SQL', 'Language', 85, 'fas fa-database', 7),

-- Frameworks
('Angular', 'Framework', 85, 'fab fa-angular', 8),
('React', 'Framework', 75, 'fab fa-react', 9),
('Node.js', 'Framework', 80, 'fab fa-node', 10),
('Laravel', 'Framework', 85, 'fab fa-laravel', 11),
('Express.js', 'Framework', 80, 'fab fa-node-js', 12),

-- Tools
('Git', 'Tool', 90, 'fab fa-git-alt', 13),
('Docker', 'Tool', 70, 'fab fa-docker', 14),
('MySQL', 'Tool', 85, 'fas fa-database', 15),
('VS Code', 'Tool', 95, 'fas fa-code', 16),
('Linux', 'Tool', 80, 'fab fa-linux', 17),

-- Other
('REST APIs', 'Other', 90, 'fas fa-plug', 18),
('Agile/Scrum', 'Other', 85, 'fas fa-users', 19),
('UI/UX Design', 'Other', 70, 'fas fa-paint-brush', 20);

-- Insert sample projects
INSERT INTO projects (title, description, tech_stack, github_url, category, status) VALUES
('E-Commerce Platform', 'A full-stack e-commerce application with product management, cart functionality, payment integration, and order tracking. Built with PHP backend and Angular frontend.', 'PHP, Angular, MySQL, Stripe API', 'https://github.com/umarshaikh/ecommerce-platform', 'Web App', 'active'),
('Task Management System', 'Collaborative task management tool with real-time updates, drag-and-drop interface, team workspaces, and progress analytics.', 'Node.js, React, MongoDB, Socket.io', 'https://github.com/umarshaikh/task-manager', 'Web App', 'active'),
('Blog CMS', 'Content management system with markdown editor, SEO optimization, comment system, and admin dashboard for content creators.', 'PHP, Laravel, MySQL, Vue.js', 'https://github.com/umarshaikh/blog-cms', 'CMS', 'active'),
('Weather Dashboard', 'Real-time weather tracking application with location-based forecasts, interactive maps, and historical weather data visualization.', 'JavaScript, OpenWeather API, Chart.js', 'https://github.com/umarshaikh/weather-dashboard', 'Dashboard', 'active'),
('Chat Application', 'Real-time messaging app with private conversations, group chats, file sharing, and end-to-end encryption.', 'Node.js, Express, Socket.io, MongoDB', 'https://github.com/umarshaikh/chat-app', 'Real-time', 'active'),
('Portfolio Generator', 'Dynamic portfolio website generator that creates personalized portfolio sites from user-provided information and templates.', 'PHP, Angular, MySQL, Tailwind CSS', 'https://github.com/umarshaikh/portfolio-gen', 'Tool', 'active'),
('API Gateway Service', 'Microservices API gateway with rate limiting, authentication, request routing, and comprehensive logging.', 'Node.js, Express, Redis, Docker', 'https://github.com/umarshaikh/api-gateway', 'Backend', 'active'),
('Code Editor Extension', 'VS Code extension for enhanced PHP development with IntelliSense, code snippets, and debugging tools.', 'TypeScript, VS Code API', 'https://github.com/umarshaikh/php-ext', 'Tool', 'active');

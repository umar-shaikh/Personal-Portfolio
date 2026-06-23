# Umar Shaikh - Portfolio Website

A full-stack portfolio website for **Umar Shaikh**, a Full Stack Developer with a Bachelor of Engineering in Information Technology. Built with **Angular** frontend, **PHP** backend, and **MySQL** database.

## Features

- **Hero Section** - Animated typing effect with code rain background
- **Projects Gallery** - Filterable portfolio with project details
- **About Page** - Bio, skills, experience timeline, and education
- **Contact Form** - Send messages directly to the database
- **Resume Management** - Upload, download, and manage resume (PDF/DOC/DOCX)
- **Admin Dashboard** - Secure admin panel to manage all content
- **Responsive Design** - Works on all devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 18, TypeScript, CSS3 |
| Backend | PHP 8.x (REST API) |
| Database | MySQL 5.7+ |
| Styling | Custom CSS with CSS Variables |
| Icons | Font Awesome 6 |

## Project Structure

```
umar-portfolio/
|
|-- frontend/                 # Angular Frontend
|   |-- src/
|   |   |-- app/
|   |   |   |-- components/   # Reusable components (navbar, footer)
|   |   |   |-- pages/        # Page components
|   |   |   |   |-- home/     # Hero, featured projects, skills
|   |   |   |   |-- projects/ # All projects with filtering
|   |   |   |   |-- about/    # Bio, resume, skills, experience
|   |   |   |   |-- contact/  # Contact form
|   |   |   |   |-- login/    # Admin login
|   |   |   |   |-- admin/    # Dashboard (resume, messages, projects)
|   |   |   |-- models/       # TypeScript interfaces
|   |   |   |-- services/     # API & Auth services
|   |   |   |-- guards/       # Route guards
|   |   |-- styles.css        # Global styles
|   |-- angular.json
|   |-- package.json
|
|-- backend/                  # PHP Backend API
|   |-- api/
|   |   |-- config.php        # Database configuration
|   |   |-- projects.php      # Projects CRUD
|   |   |-- resume.php        # Resume upload/download
|   |   |-- contact.php       # Contact messages
|   |   |-- skills.php        # Skills endpoint
|   |   |-- auth.php          # Authentication
|   |-- uploads/              # Resume storage
|
|-- database/
|   |-- schema.sql            # MySQL database schema
|
|-- .htaccess                 # Apache rewrite rules
```

## Quick Start

### Prerequisites

- **XAMPP** or **WAMP** (Apache + MySQL + PHP)
- **Node.js** 18+ and **npm**
- **Angular CLI** (`npm install -g @angular/cli`)

### 1. Database Setup

1. Open **phpMyAdmin** (http://localhost/phpmyadmin)
2. Create a new database called `umar_portfolio`
3. Import `database/schema.sql`
4. Or run the SQL directly in the SQL tab

### 2. Backend Setup

1. Copy the entire project to your web server:
   - **XAMPP**: `C:\xampp\htdocs\umar-portfolio\`
   - **WAMP**: `C:\wamp64\www\umar-portfolio\`

2. Update database credentials in `backend/api/config.php` if needed:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USERNAME', 'root');      // Your MySQL username
   define('DB_PASSWORD', '');          // Your MySQL password
   define('DB_NAME', 'umar_portfolio');
   ```

3. Create the uploads directory (if not exists):
   ```
   backend/uploads/   (chmod 755)
   ```

4. Create admin user by sending a POST request to:
   ```
   POST http://localhost/umar-portfolio/backend/api/auth.php?action=setup
   Content-Type: application/json

   {
     "username": "admin",
     "password": "your_secure_password",
     "email": "admin@example.com"
   }
   ```
   Or use curl:
   ```bash
   curl -X POST "http://localhost/umar-portfolio/backend/api/auth.php?action=setup" \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"your_password","email":"admin@example.com"}'
   ```

### 3. Frontend Setup

```bash
cd frontend
npm install
ng serve
```

The Angular app will run at `http://localhost:4200`

### 4. Update API URL

In `frontend/src/app/services/api.service.ts`, update the base URL:

```typescript
private baseUrl = 'http://localhost/umar-portfolio/backend/api';
```

### 5. Build for Production

```bash
cd frontend
ng build --configuration production
```

The built files will be in `frontend/dist/umar-portfolio/`. Copy these to your web server's public directory.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/projects.php` | GET | List all projects (optional: `?category=&status=`) |
| `/api/projects.php?id=1` | GET | Get single project |
| `/api/projects.php` | POST | Create project |
| `/api/projects.php` | PUT | Update project |
| `/api/projects.php?id=1` | DELETE | Delete project |
| `/api/resume.php` | GET | Get resume info |
| `/api/resume.php?download=1` | GET | Download resume file |
| `/api/resume.php` | POST | Upload resume (multipart/form-data) |
| `/api/resume.php?id=1` | DELETE | Delete resume |
| `/api/contact.php` | GET | List all messages |
| `/api/contact.php` | POST | Send contact message |
| `/api/contact.php` | PUT | Mark message as read |
| `/api/contact.php?id=1` | DELETE | Delete message |
| `/api/skills.php` | GET | List skills (optional: `?category=`) |
| `/api/auth.php?action=login` | POST | Login |
| `/api/auth.php?action=logout` | POST | Logout |
| `/api/auth.php?action=check` | GET | Check session |
| `/api/auth.php?action=setup` | POST | Create admin user |

## Deployment

### Free Hosting Options

#### 1. InfinityFree (PHP + MySQL)
1. Sign up at [infinityfree.net](https://infinityfree.net)
2. Create a new hosting account
3. Upload files via FTP or File Manager
4. Create MySQL database and import `schema.sql`
5. Update `config.php` with new database credentials
6. Build Angular app and upload `dist/` contents to `htdocs/`

#### 2. 000webhost
1. Sign up at [000webhost.com](https://000webhost.com)
2. Upload PHP backend files
3. Create MySQL database
4. Upload built Angular frontend files

#### 3. Vercel/Netlify (Frontend) + Render/Heroku (Backend)
- Deploy Angular frontend to Vercel or Netlify
- Deploy PHP backend to Render or Heroku
- Update API URL in frontend

### Deployment Checklist

- [ ] Update database credentials in `config.php`
- [ ] Update API base URL in frontend services
- [ ] Build Angular for production (`ng build`)
- [ ] Upload all files to web server
- [ ] Set `backend/uploads/` directory permissions to 755
- [ ] Import database schema
- [ ] Create admin user via setup endpoint
- [ ] Test all API endpoints
- [ ] Enable HTTPS

## Environment Variables (Optional)

You can set these environment variables instead of editing `config.php`:

```bash
export DB_HOST=localhost
export DB_USERNAME=root
export DB_PASSWORD=
export DB_NAME=umar_portfolio
```

## Customization

### Changing Colors
Edit CSS variables in `frontend/src/styles.css`:

```css
:root {
  --color-accent: #c8a45c;      /* Primary accent */
  --color-bg: #0a0a0a;          /* Background */
  --color-text: #e0e0e0;        /* Text color */
}
```

### Adding Projects
Use the admin dashboard at `/admin` or directly insert into the `projects` table.

### Updating Resume
Upload through the admin dashboard or use the resume API endpoint.

## Troubleshooting

### CORS Issues
If you get CORS errors, ensure the PHP headers are set in `config.php`:
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
```

### Database Connection Failed
- Check MySQL is running
- Verify credentials in `config.php`
- Ensure database `umar_portfolio` exists

### File Upload Issues
- Check `backend/uploads/` directory exists and is writable
- Verify PHP `upload_max_filesize` is at least 10M
- Check `post_max_size` in php.ini

### Angular Build Errors
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## License

This project is open source and available for personal use.

---

**Built with passion by Umar Shaikh** 
Bachelor of Engineering in Information Technology | Full Stack Developer

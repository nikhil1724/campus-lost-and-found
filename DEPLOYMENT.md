# Deployment Guide

This guide covers deploying Campus Lost & Found to production environments.

## Prerequisites

- Docker & Docker Compose (for containerized deployment)
- OR Java 17+ and Node.js 16+ (for manual deployment)
- MySQL 8.0+ database
- Git

## 📦 Option 1: Docker Compose (Recommended)

### Quick Deploy

```bash
# Clone repository
git clone <repo-url>
cd "Campus Lost and Found"

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Build and start services
docker-compose up --build -d

# Check status
docker-compose ps
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Database: mysql://localhost:3306/lostandfound

### Stopping Services

```bash
docker-compose down

# Keep volumes for persistent data
docker-compose down -v  # Remove volumes too
```

### Rebuilding

```bash
docker-compose build --no-cache
docker-compose up -d
```

## 🖥️ Option 2: Manual Deployment

### Backend Deployment

#### 1. Prepare Environment

```bash
cd backend

# Set environment variables
export JAVA_HOME=/path/to/jdk25
export MYSQL_HOST=localhost
export MYSQL_USER=root
export MYSQL_PASSWORD=yourpassword
export APP_JWT_SECRET=your-secret-key-change-this
```

#### 2. Build JAR

```bash
./mvnw clean package -DskipTests
```

Output: `target/campus-lost-and-found-0.0.1-SNAPSHOT.jar`

#### 3. Configure Database

Create MySQL database:
```sql
CREATE DATABASE lostandfound;
CREATE USER 'campus_user'@'localhost' IDENTIFIED BY 'campus_password';
GRANT ALL PRIVILEGES ON lostandfound.* TO 'campus_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 4. Update Application Properties

Edit `src/main/resources/application.properties`:

```properties
# Disable H2, enable MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/lostandfound
spring.datasource.username=campus_user
spring.datasource.password=campus_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

# JWT Secret (CHANGE THIS!)
app.jwt.secret=YourVerySecureSecretKeyWithAtLeast32Characters
app.jwt.expirationMs=86400000
```

#### 5. Run Application

**Option A: Using Maven Wrapper**
```bash
./mvnw spring-boot:run
```

**Option B: Using JAR**
```bash
java -jar target/campus-lost-and-found-0.0.1-SNAPSHOT.jar
```

**Option C: Using systemd (Linux)**

Create `/etc/systemd/system/campus-lost-found.service`:

```ini
[Unit]
Description=Campus Lost and Found Backend
After=network.target mysql.service

[Service]
User=www-data
WorkingDirectory=/opt/campus-lost-found
Environment="JAVA_HOME=/usr/lib/jvm/java-25-openjdk"
ExecStart=/usr/lib/jvm/java-25-openjdk/bin/java -jar /opt/campus-lost-found/app.jar
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl daemon-reload
sudo systemctl enable campus-lost-found
sudo systemctl start campus-lost-found

# Check status
sudo systemctl status campus-lost-found

# View logs
sudo journalctl -u campus-lost-found -f
```

### Frontend Deployment

#### Option A: Using Node Serve

```bash
cd campus-frontend

# Build
npm ci
npm run build

# Serve production build
npm install -g serve
serve -s build -l 3000
```

#### Option B: Using Nginx (Recommended)

```bash
# Build
npm ci
npm run build

# Copy to Nginx
sudo cp -r build/* /var/www/html/

# Configure Nginx
```

Create `/etc/nginx/sites-available/campus-lost-found`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/ssl/certs/your-cert.crt;
    ssl_certificate_key /etc/ssl/private/your-key.key;
    ssl_protocols TLSv1.2 TLSv1.3;

    # Compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json;

    # Root directory
    root /var/www/html;
    index index.html;

    # React routing
    location / {
        try_files $uri /index.html;
    }

    # API proxy
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static assets cache
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/campus-lost-found /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 🔒 Security Hardening

### 1. Change Default Secrets

```bash
# Generate strong JWT secret
openssl rand -base64 32
```

Update in `application.properties`:
```properties
app.jwt.secret=your-generated-secret-here
```

### 2. SSL/TLS Certificates

Use Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

### 3. Database Security

```sql
-- Create restricted user (not root)
CREATE USER 'campus_prod'@'localhost' IDENTIFIED BY 'strong-password';
GRANT ALL PRIVILEGES ON lostandfound.* TO 'campus_prod'@'localhost';

-- Disable root password access
ALTER USER 'root'@'localhost' IDENTIFIED BY 'very-strong-password';
```

### 4. Firewall Configuration

```bash
# Allow only necessary ports
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

### 5. Application Security

In `application.properties`:
```properties
# Security headers
server.servlet.session.cookie.secure=true
server.servlet.session.cookie.http-only=true
server.servlet.session.cookie.same-site=strict

# Disable stack trace exposure
server.error.include-stacktrace=never
server.error.include-binding-errors=never

# Enable HTTPS only
server.http2.enabled=true
```

## 📊 Monitoring & Logging

### Application Logs

Backend logs:
```bash
tail -f logs/application.log
```

Frontend logs:
```bash
# Check browser console (F12)
# Or use nginx error logs
tail -f /var/log/nginx/error.log
```

### Health Check

```bash
# Backend health
curl http://localhost:8080/actuator/health

# Frontend
curl http://localhost:3000
```

## 🔄 Continuous Deployment

See `.github/workflows/deploy.yml` for GitHub Actions CI/CD pipeline.

### Manual Deployment Checklist

- [ ] All tests pass locally
- [ ] Code is committed and pushed
- [ ] Environment variables configured
- [ ] Database migrations complete
- [ ] SSL certificates valid
- [ ] Backups taken
- [ ] Monitoring configured
- [ ] Logs verified

## 🆘 Troubleshooting

### Backend Won't Start

```bash
# Check Java version
java -version

# Check port availability
lsof -i :8080

# Check logs
cat logs/application.log | tail -50
```

### Database Connection Error

```bash
# Test MySQL connection
mysql -h localhost -u campus_user -p lostandfound

# Check MySQL service
sudo service mysql status
sudo service mysql restart
```

### Frontend Blank Page

```bash
# Check API connection
curl http://localhost:8080/api/items

# Clear browser cache
# Check browser console for errors (F12)
```

## 📈 Performance Optimization

1. **Enable caching**: Configure Redis for session storage
2. **Database indexing**: Ensure key columns are indexed
3. **CDN**: Use CDN for static assets
4. **Compression**: Enable gzip in Nginx
5. **Pagination**: Implement for large datasets

## 🔄 Backup & Recovery

### Backup Database

```bash
mysqldump -u campus_user -p lostandfound > backup.sql
```

### Restore Database

```bash
mysql -u campus_user -p lostandfound < backup.sql
```

### Backup Application

```bash
tar -czf campus-lost-found-backup.tar.gz \
    backend/target/campus-lost-and-found-0.0.1-SNAPSHOT.jar \
    campus-frontend/build/ \
    .env
```

## 📞 Support

For deployment issues:
1. Check application logs
2. Verify environment configuration
3. Test connectivity to external services
4. Check system resources (disk, memory)

---

**Last Updated**: March 3, 2026  
**Maintainer**: Your Team

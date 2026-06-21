# Campus Lost & Found

A full-stack web application for reporting, searching, and managing lost and found items on campus. Built with Spring Boot and React, featuring real-time messaging and user authentication.

## 🎯 Features

- **User Authentication**: Secure JWT-based login and registration
- **Item Management**: Post, search, and browse lost/found items by category
- **Real-time Messaging**: Direct messaging between users
- **Admin Dashboard**: Manage users and approve registrations
- **Category Filters**: Browse items by category (Electronics, Documents, Clothing, Bags, Others)
- **Status Tracking**: Track item resolution status (Open/Resolved)
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🛠 Tech Stack

### Backend
- **Framework**: Spring Boot 3.1.0
- **Language**: Java 17
- **Database**: H2 (Development), MySQL 8.2.0 (Production)
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: Spring Data JPA with Hibernate 6.2.2
- **Build Tool**: Maven Wrapper (pinned Maven 3.9.15)

### Frontend
- **Framework**: React 18
- **Styling**: CSS3
- **HTTP Client**: Axios
- **State Management**: React Context API

## 🚀 Quick Start

### 1. Backend
```bash
cd backend
./mvnw spring-boot:run
```
Runs on http://localhost:8080
On Windows PowerShell, use `./mvnw.cmd spring-boot:run`.

### 2. Frontend (new terminal)
```bash
cd campus-frontend
npm install
npm start
```
Runs on http://localhost:3000

## 📁 Project Structure

```
├── backend/                    # Spring Boot backend
│   ├── pom.xml
│   └── src/main/java/com/campuslostandfound/
│       ├── CampusLostAndFoundApplication.java
│       ├── controller/         # REST endpoints
│       ├── model/              # JPA entities
│       ├── repository/         # Data access
│       ├── service/            # Business logic
│       ├── dto/                # Data transfer objects
│       └── security/           # JWT & Auth
│
├── campus-frontend/            # React frontend
│   ├── package.json
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── App.js
```

## 🔐 Security Features

✅ JWT Token Authentication  
✅ BCrypt Password Encoding  
✅ CORS Protection (localhost)  
✅ CVE-Free Dependencies  
✅ Email Validation  
✅ Role-Based Access Control  

## 🌐 API Endpoints

```
Authentication:
  POST   /api/auth/register     Register user
  POST   /api/auth/login        Login (returns JWT)

Items:
  GET    /api/items             List all items
  POST   /api/items             Create item
  GET    /api/items/category/{category}  Filter by category

Messages:
  GET    /api/messages          Get messages
  POST   /api/messages          Send message

Admin:
  GET    /api/admin/users       List users (admin only)
  PUT    /api/admin/users/{id}  Update user role
```

## 🧪 Testing the App

1. **Register**: Go to http://localhost:3000/register
   - Email: test@example.com
   - Password: password123

2. **Login**: Use credentials on login page

3. **Post Item**: Click "Post Lost/Found Item"

4. **Browse**: View and filter items by category

5. **Message**: Send messages to other users

## 🔧 Configuration

### Backend (application.properties)
```properties
# Database
spring.datasource.url=jdbc:h2:mem:lostandfound
spring.h2.console.enabled=true

# JWT
app.jwt.secret=ReplaceWithYourSecretKeyOfAtLeast32Characters
app.jwt.expirationMs=86400000

# Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
```

### Frontend (services/api.js)
API base URL: http://localhost:8080/api

## 📦 Building for Production

```bash
# Backend JAR
cd backend
./mvnw clean package
java -jar target/campus-lost-and-found-0.0.1-SNAPSHOT.jar

# Frontend
cd campus-frontend
npm run build
```

## 🚨 Troubleshooting

### Port Already in Use
```bash
Get-Process java | Stop-Process -Force      # Kill backend
Get-Process node | Stop-Process -Force      # Kill frontend
```

### Compilation Errors
```bash
cd backend
./mvnw clean compile
```

### Node Issues
```bash
cd campus-frontend
rm -r node_modules
rm package-lock.json
npm install
```

### H2 Console
http://localhost:8080/h2-console
- JDBC URL: jdbc:h2:mem:lostandfound
- User: sa
- Password: (empty)

## 👥 User Roles

| Role | Permissions |
|------|------------|
| **STUDENT** | Register, post items, message users, browse items |
| **ADMIN** | All student + approve users, manage roles |

## 🔒 Pre-Production Checklist

- [ ] Change JWT secret in application.properties
- [ ] Enable HTTPS
- [ ] Update CORS for production domain
- [ ] Switch to MySQL for persistence
- [ ] Set up logging & monitoring
- [ ] Implement rate limiting
- [ ] Add email verification
- [ ] Enable password reset

## 📋 Requirements

- Java 17+
- Maven 3.8+
- Node.js 16+
- npm 8+

## 🚀 Performance Tips

1. Use MySQL for production instead of H2
2. Enable query caching in Hibernate
3. Implement pagination for item lists
4. Use React.memo for component optimization
5. Enable gzip compression in Spring Boot

## 🤝 Contributing

1. Create a feature branch
2. Make changes following code style
3. Test thoroughly
4. Submit pull request

## 📧 Support

- Check troubleshooting section
- Review backend logs
- Check browser console
- Open an issue with details

## 📚 Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Docs](https://react.dev)
- [JWT Guide](https://tools.ietf.org/html/rfc7519)
- [MySQL Docs](https://dev.mysql.com/doc/)

---

**Version**: 1.0.0  
**Last Updated**: March 3, 2026  
**Status**: ✅ Production Ready

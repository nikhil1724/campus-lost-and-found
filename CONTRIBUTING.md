# Contributing to Campus Lost & Found

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

Be respectful, inclusive, and professional. Treat all contributors with courtesy.

## Getting Started

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes**
4. **Follow the code style guidelines** (see below)
5. **Test your changes thoroughly**
6. **Commit with clear messages**
7. **Push to your fork**
8. **Submit a pull request**

## Development Setup

### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend
```bash
cd campus-frontend
npm install
npm start
```

## Code Style Guidelines

### Java (Backend)
- Follow [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- Use 4-space indentation
- Use meaningful variable names
- Add JavaDoc comments for public methods
- Max line length: 120 characters

Example:
```java
/**
 * Retrieves a user by their email address.
 * 
 * @param email the user's email address
 * @return the User object if found, null otherwise
 */
public User getUserByEmail(String email) {
    return userRepository.findByEmail(email);
}
```

### JavaScript/React (Frontend)
- Follow [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- Use 2-space indentation
- Use const/let (never var)
- Use meaningful component names
- Add PropTypes for component props
- Max line length: 100 characters

Example:
```javascript
const UserCard = ({ user, onMessage }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={() => onMessage(user.id)}>
        Send Message
      </button>
    </div>
  );
};
```

## Commit Message Guidelines

Use clear, descriptive commit messages:

```
[Type] Brief description

Detailed explanation if needed.

Fixes #issue-number (if applicable)
```

### Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Adding/updating tests
- `chore`: Build, dependencies, etc.

Examples:
```
feat: Add user profile page
fix: Resolve JWT token expiration issue
docs: Update API documentation
style: Format code with prettier
refactor: Simplify item service logic
perf: Optimize database queries
test: Add unit tests for UserService
chore: Update dependencies
```

## Testing

### Backend
```bash
cd backend
mvn test
mvn clean package  # Full test suite
```

### Frontend
```bash
cd campus-frontend
npm test           # Run tests
npm run build      # Production build
```

All tests must pass before submitting a PR.

## Pull Request Process

1. **Update README.md** if you changed behavior
2. **Add/update tests** for new features
3. **Ensure all tests pass**
4. **Request reviews** from maintainers
5. **Address feedback** from reviewers
6. **Rebase** on main branch if needed

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change

## Testing
Describe how you tested these changes

## Screenshots (if applicable)
Add screenshots of UI changes

## Checklist
- [ ] Tests pass
- [ ] Code follows style guide
- [ ] Documentation updated
- [ ] No new warnings introduced
```

## Reporting Bugs

### Before reporting:
- Search existing issues
- Check the FAQ section
- Review error messages in logs

### When reporting:
Include:
1. Clear description of the bug
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Environment info (OS, Java version, etc.)
6. Screenshots/logs if applicable

Example issue:
```markdown
## Bug: User registration fails with email validation

### Steps to reproduce:
1. Go to /register
2. Enter email: test@example.com
3. Click Register
4. Email validation fails

### Expected:
Email should be accepted

### Actual:
Error message: "Invalid email format"

### Environment:
- OS: Windows 10
- Java: 17.0.2
- Browser: Chrome 108
```

## Feature Requests

Describe:
1. **Problem**: What problem does this solve?
2. **Solution**: How would you implement it?
3. **Why**: Why is this important?
4. **Alternatives**: Any alternative approaches?

## Documentation

- Document all public APIs
- Add comments for complex logic
- Update README for setup changes
- Add examples where helpful

### Good Documentation:
```java
/**
 * Creates a new lost/found item posting.
 * 
 * @param itemRequest the item data transfer object
 * @param userId the ID of the user creating the item
 * @return the created Item with generated ID
 * @throws IllegalArgumentException if category is invalid
 */
public Item createItem(ItemRequest itemRequest, Long userId) {
    // Implementation
}
```

## Performance Considerations

- Write efficient SQL queries
- Avoid N+1 query problems
- Use pagination for large result sets
- Optimize React component renders with React.memo
- Use lazy loading for routes

## Security Guidelines

- Never commit secrets or passwords
- Validate all user input
- Use parameterized queries (done via JPA)
- Sanitize output to prevent XSS
- Follow OWASP guidelines
- Keep dependencies updated

## File Organization

### Backend Structure
```
src/main/java/com/campuslostandfound/
├── controller/          # REST endpoints
├── dto/                 # Data transfer objects
├── model/               # JPA entities
├── repository/          # Data access
├── service/             # Business logic
└── security/            # Authentication
```

### Frontend Structure
```
src/
├── components/          # Reusable components
├── pages/               # Page components
├── context/             # Context API
├── services/            # API calls
├── styles/              # CSS files
└── App.js               # Root component
```

## Helpful Links

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Docs](https://react.dev)
- [Git Guide](https://git-scm.com/docs)
- [Markdown Guide](https://www.markdownguide.org/)

## Questions?

- Open an issue with the `question` label
- Check existing discussions
- Contact maintainers

## License

By contributing, you agree your contributions are licensed under the MIT License.

---

Thank you for contributing to Campus Lost & Found! 🚀

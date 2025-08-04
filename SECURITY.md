# Security Policy

## Supported Versions

Use this section to tell people about which versions of your project are currently being supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security vulnerabilities seriously. If you discover a security vulnerability in Snake Game, please follow these steps:

### 1. **DO NOT** create a public GitHub issue

Security vulnerabilities should be reported privately to avoid potential exploitation.

### 2. Email the maintainers

Send an email to the project maintainers with the following information:

- **Subject**: `[SECURITY] Snake Game Vulnerability Report`
- **Description**: Detailed description of the vulnerability
- **Steps to Reproduce**: Clear steps to reproduce the issue
- **Impact**: Potential impact of the vulnerability
- **Suggested Fix**: If you have any suggestions for fixing the issue

### 3. What to expect

- You will receive an acknowledgment within 48 hours
- We will investigate the reported vulnerability
- We will provide updates on the progress
- Once fixed, we will credit you in the security advisory (if you wish)

### 4. Disclosure Timeline

- **Initial Response**: Within 48 hours
- **Investigation**: 1-7 days
- **Fix Development**: 1-14 days (depending on complexity)
- **Public Disclosure**: After fix is released

## Security Best Practices

### For Users

1. **Keep Updated**: Always use the latest version of Snake Game
2. **Browser Security**: Use modern browsers with security updates
3. **HTTPS**: Access the game over HTTPS when possible
4. **Local Storage**: Be aware that high scores are stored locally

### For Developers

1. **Input Validation**: Validate all user inputs
2. **XSS Prevention**: Sanitize any dynamic content
3. **CSP**: Consider implementing Content Security Policy
4. **Regular Updates**: Keep dependencies updated

## Known Security Considerations

### Local Storage
- The game uses `localStorage` to store high scores
- This data is stored locally and is not transmitted to any server
- Users can clear this data through browser settings

### External Dependencies
- Bootstrap 5 (CDN)
- Font Awesome (CDN)
- Vazir Font (CDN)

All external dependencies are loaded from trusted CDNs and are widely used in production environments.

## Contact Information

For security-related issues, please contact:

- **Email**: [Your Email Address]
- **GitHub**: [Your GitHub Username]

## Security Updates

Security updates will be released as patch versions (e.g., 1.0.1, 1.0.2) and will be documented in the CHANGELOG.md file.

## Responsible Disclosure

We appreciate security researchers who follow responsible disclosure practices. We will work with you to address any security issues found and will credit you appropriately for your contributions to the security of Snake Game. 
# Contributing to Snake Game

Thank you for your interest in contributing to the Snake Game project! This document provides guidelines and information for contributors.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Code Style](#code-style)
- [Making Changes](#making-changes)
- [Submitting Changes](#submitting-changes)
- [Bug Reports](#bug-reports)
- [Feature Requests](#feature-requests)

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your changes
4. Make your changes
5. Test your changes
6. Submit a pull request

## Development Setup

### Prerequisites

- A modern web browser
- Python 3.x (for local development server)
- Git

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/snake-game.git
   cd snake-game
   ```

2. Start the development server:
   ```bash
   python -m http.server 8000
   ```

3. Open your browser and navigate to `http://localhost:8000`

## Code Style

### JavaScript
- Use ES6+ features
- Use meaningful variable and function names
- Add comments for complex logic
- Follow camelCase naming convention
- Use const and let instead of var

### CSS
- Use meaningful class names
- Follow BEM methodology when possible
- Use CSS custom properties for colors and values
- Add comments for complex selectors

### HTML
- Use semantic HTML elements
- Add proper alt attributes for images
- Use descriptive class names
- Maintain proper indentation

## Making Changes

### Before Making Changes

1. Check existing issues and pull requests
2. Discuss major changes in an issue first
3. Ensure your changes align with the project goals

### During Development

1. Keep changes focused and small
2. Test your changes thoroughly
3. Update documentation if needed
4. Follow the existing code style

### Testing

- Test the game in different browsers
- Test responsive design on different screen sizes
- Test all game mechanics (movement, collision, scoring)
- Test keyboard controls
- Test pause/resume functionality

## Submitting Changes

### Pull Request Process

1. Update the README.md if needed
2. Update the CHANGELOG.md with your changes
3. Ensure all tests pass
4. Add a descriptive title and description
5. Reference any related issues

### Commit Messages

Use clear and descriptive commit messages:

```
feat: add new bomb explosion animation
fix: resolve wall collision detection issue
docs: update README with new features
style: improve button hover effects
```

## Bug Reports

When reporting bugs, please include:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**: Step-by-step instructions
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: Browser, OS, screen size
6. **Screenshots**: If applicable

## Feature Requests

When requesting features, please include:

1. **Description**: Clear description of the feature
2. **Use Case**: Why this feature is needed
3. **Implementation Ideas**: How it could be implemented
4. **Mockups**: If applicable

## Code of Conduct

- Be respectful and inclusive
- Use welcoming and inclusive language
- Be collaborative and open to feedback
- Focus on what is best for the community

## License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

## Questions?

If you have any questions about contributing, please open an issue or contact the maintainers.

Thank you for contributing to Snake Game! 🐍 
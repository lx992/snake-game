# Deployment Guide

This guide provides instructions for deploying the Snake Game to various platforms and hosting services.

## Table of Contents

- [Local Development](#local-development)
- [Static Hosting](#static-hosting)
- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [Firebase Hosting](#firebase-hosting)
- [Traditional Web Server](#traditional-web-server)

## Local Development

### Prerequisites
- Python 3.x
- Modern web browser

### Steps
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

## Static Hosting

Since this is a static web application, it can be hosted on any static hosting service.

### Required Files
Ensure these files are included in your deployment:
- `index.html`
- `style.css`
- `script.js`
- `README.md` (optional)

## GitHub Pages

### Automatic Deployment
1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main` or `master`)
4. Save the settings
5. Your game will be available at `https://yourusername.github.io/repository-name`

### Manual Deployment
1. Create a new branch called `gh-pages`
2. Push your files to this branch
3. Configure GitHub Pages to use the `gh-pages` branch

## Netlify

### Drag & Drop Deployment
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder to the deployment area
3. Your site will be deployed automatically

### Git Integration
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build command: (leave empty for static sites)
   - Publish directory: `.` (root directory)
3. Deploy automatically on every push

### Custom Domain
1. Go to Site settings > Domain management
2. Add your custom domain
3. Configure DNS settings as instructed

## Vercel

### CLI Deployment
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Git Integration
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect it as a static site
3. Deploy automatically on every push

## Firebase Hosting

### Setup
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase:
   ```bash
   firebase init hosting
   ```

4. Configure:
   - Public directory: `.`
   - Single-page app: `No`
   - GitHub Actions: `Yes` (optional)

5. Deploy:
   ```bash
   firebase deploy
   ```

## Traditional Web Server

### Apache
1. Upload files to your web server
2. Ensure `.htaccess` is configured (if needed)
3. Set proper file permissions (644 for files, 755 for directories)

### Nginx
1. Upload files to your web server
2. Configure nginx to serve static files:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /path/to/snake-game;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```

### IIS (Windows Server)
1. Upload files to your web server
2. Create a new website in IIS Manager
3. Point to your project directory
4. Set default document to `index.html`

## Environment Variables

This project doesn't require any environment variables as it's a client-side application.

## Performance Optimization

### Before Deployment
1. **Minify CSS and JavaScript** (optional):
   - Use tools like UglifyJS for JavaScript
   - Use CSS minifiers for stylesheets

2. **Optimize Images** (if any are added):
   - Compress images
   - Use appropriate formats (WebP, PNG, JPG)

3. **Enable Compression**:
   - Enable gzip compression on your server
   - Configure proper cache headers

### CDN Usage
The project already uses CDNs for:
- Bootstrap 5
- Font Awesome
- Vazir Font

## SSL/HTTPS

### Why HTTPS is Important
- Required for modern browser features
- Improves security
- Better SEO ranking

### Enabling HTTPS
- **Netlify/Vercel**: Automatic SSL certificates
- **GitHub Pages**: Automatic SSL certificates
- **Firebase**: Automatic SSL certificates
- **Custom Domain**: Use Let's Encrypt or your hosting provider's SSL

## Monitoring

### Analytics (Optional)
Consider adding analytics to track usage:
- Google Analytics
- Plausible Analytics
- Simple Analytics

### Error Tracking
For production deployments, consider adding error tracking:
- Sentry
- LogRocket
- Bugsnag

## Troubleshooting

### Common Issues

1. **Game not loading**:
   - Check browser console for errors
   - Ensure all files are uploaded
   - Verify file paths are correct

2. **Fonts not loading**:
   - Check internet connection
   - Verify CDN links are accessible
   - Consider hosting fonts locally

3. **Performance issues**:
   - Check file sizes
   - Enable compression
   - Use CDN for external resources

### Browser Compatibility
Test the game in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support

If you encounter deployment issues:
1. Check the browser console for errors
2. Verify all files are present
3. Test locally first
4. Check hosting provider documentation
5. Open an issue on GitHub

## Security Considerations

- The game uses `localStorage` for high scores
- No sensitive data is transmitted
- All external resources are from trusted CDNs
- Consider implementing CSP headers for additional security 
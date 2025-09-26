# P11D Digital Service - Deployment Guide

## Prerequisites

### System Requirements
- Node.js 18+ and npm
- SSL certificate for HTTPS
- Session storage (Redis recommended for production)
- Load balancer (for multiple instances)

### Environment Variables
```bash
# Required
# SESSION_SECRET should be a securely-generated random string. Do NOT commit secrets to
# source control. Use a secrets manager or environment provisioning system in production.
SESSION_SECRET=<secure-random-string>
NODE_ENV=production
PORT=3000

# Optional
REDIS_URL=redis://localhost:6379
DATABASE_URL=postgresql://user:password@host:port/db  # replace with your DB connection
HMRC_API_ENDPOINT=https://api.hmrc.gov.uk/
```

## Installation

```bash
# Clone and install dependencies
git clone <repository-url>
cd p11d-digital-service
npm install

# Build CSS assets
npm run build:css

# Set up production environment
export NODE_ENV=production
export SESSION_SECRET=$(openssl rand -hex 32)
```

## Security Configuration

### Content Security Policy
Current CSP headers are configured in `app.js`. For production, consider:
- Restricting script sources to specific domains
- Adding reporting endpoints
- Implementing nonce-based script execution

### Session Security
```javascript
// app.js - production session config
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true,      // HTTPS only
    httpOnly: true,    // Prevent XSS
    maxAge: 3600000,   // 1 hour
    sameSite: 'strict' // CSRF protection
  },
  store: new RedisStore({
    url: process.env.REDIS_URL
  })
}))
```

### CSRF Protection
CSRF protection is commented out in current code. For production:
```javascript
const csrf = require('csurf')
app.use(csrf())
```

## Monitoring & Logging

### Health Checks
Add route for monitoring:
```javascript
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() })
})
```

### Application Logging
Consider implementing:
- Winston for structured logging
- Request/response logging
- Error tracking (Sentry, etc.)
- Performance monitoring

## Load Balancing & Scaling

### nginx Configuration
```nginx
upstream p11d_app {
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}

server {
    listen 80;
    server_name your-domain.gov.uk;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.gov.uk;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/private.key;

    location / {
        proxy_pass http://p11d_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Database Integration

For production, integrate with HMRC systems:
```javascript
// app/models/p11d.js
const submitToHMRC = async (formData) => {
  // Implement HMRC API integration
  const response = await fetch(process.env.HMRC_API_ENDPOINT + '/p11d', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(transformFormData(formData))
  })
  return response.json()
}
```

## Performance Optimization

### Caching Strategy
- Static assets: CDN + long cache headers
- Session data: Redis with appropriate TTL
- API responses: Short-term caching where appropriate

### Asset Optimization
```bash
# Minify CSS
npm run build:css

# Optimize images (if any added)
npm install imagemin-cli -g
imagemin assets/images/* --out-dir=public/images
```

## Testing in Production

### Smoke Tests
```javascript
// tests/smoke.test.js
describe('Production smoke tests', () => {
  test('Service starts successfully', async () => {
    const response = await request(app).get('/health')
    expect(response.status).toBe(200)
  })

  test('Start page loads', async () => {
    const response = await request(app).get('/')
    expect(response.status).toBe(200)
    expect(response.text).toContain('Report expenses and benefits')
  })
})
```

### Load Testing
Use tools like Artillery or Apache Bench:
```bash
# Install Artillery
npm install -g artillery

# Run load test
artillery quick --count 10 --num 5 http://localhost:3000/
```

## Backup & Recovery

### Session Data
- Regular Redis snapshots
- Implement session data export/import

### Form Submissions
- Log all submissions for audit trail
- Implement retry mechanism for API failures

## Compliance & Audit

### Security Scanning
```bash
# Run security audit
npm audit

# Check for known vulnerabilities
npx safety-cli scan
```

### Accessibility Testing
```bash
# Install Pa11y
npm install -g pa11y

# Run accessibility tests
pa11y http://localhost:3000/
```

### GDPR Compliance
- Implement data retention policies
- Add privacy notice and cookie consent
- Ensure right to erasure capabilities

## Deployment Checklist

### Pre-deployment
- [ ] Security scan completed
- [ ] Accessibility tests passing
- [ ] Load testing completed
- [ ] Backup procedures tested
- [ ] Monitoring dashboards configured

### Deployment
- [ ] Blue-green deployment configured
- [ ] Health checks responding
- [ ] SSL certificates valid
- [ ] Session storage operational
- [ ] Logs collecting properly

### Post-deployment
- [ ] End-to-end user journey tested
- [ ] Performance metrics within limits
- [ ] Error rates at acceptable levels
- [ ] User feedback mechanisms active

## Support & Maintenance

### Regular Tasks
- Security patches (monthly)
- Dependency updates (quarterly)
- Accessibility audits (annually)
- Performance reviews (quarterly)

### Emergency Procedures
- Incident response plan
- Rollback procedures
- Communication protocols
- Escalation contacts
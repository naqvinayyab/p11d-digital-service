const express = require('express')
const nunjucks = require('nunjucks')
const session = require('express-session')
const helmet = require('helmet')
const path = require('path')

const app = express()
const port = process.env.PORT || 3000

// Environment validation for secrets
if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  console.error('ERROR: SESSION_SECRET environment variable is required in production.')
  process.exit(1)
}
if (!process.env.SESSION_SECRET) {
  console.warn('Warning: SESSION_SECRET not set. Using temporary development secret. Do NOT use in production.')
}

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      fontSrc: ["'self'"]
    }
  }
}))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(session({
  // Use SESSION_SECRET from env. A development fallback is provided but
  // it must NOT be used in production.
  secret: process.env.SESSION_SECRET || 'dev-session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 3600000 }
}))

app.use('/assets', express.static(path.join(__dirname, 'node_modules/govuk-frontend/dist/govuk/assets')))
app.use('/css', express.static(path.join(__dirname, 'public/css')))
app.use('/js', express.static(path.join(__dirname, 'public/js')))

nunjucks.configure('app/views', {
  autoescape: true,
  express: app
})

const routes = require('./app/routes')
app.use('/', routes)

app.listen(port, () => {
  console.log(`P11D Digital Service running on port ${port}`)
})

module.exports = app
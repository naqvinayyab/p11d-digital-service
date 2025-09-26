// Import GOV.UK Frontend JavaScript
import { initAll } from 'govuk-frontend'

// Initialize all components
initAll()

// Accessibility enhancements
document.addEventListener('DOMContentLoaded', function() {

  // Add timeout warning for session management
  let timeoutWarning = null
  let sessionTimeout = null

  function showTimeoutWarning() {
    const warning = document.createElement('div')
    warning.className = 'govuk-notification-banner govuk-notification-banner--warning'
    warning.setAttribute('role', 'region')
    warning.setAttribute('aria-labelledby', 'govuk-notification-banner-title')
    warning.innerHTML = `
      <div class="govuk-notification-banner__header">
        <h2 class="govuk-notification-banner__title" id="govuk-notification-banner-title">
          Important
        </h2>
      </div>
      <div class="govuk-notification-banner__content">
        <p class="govuk-notification-banner__heading">
          Your session will timeout in 5 minutes due to inactivity.
          <a class="govuk-notification-banner__link" href="#" onclick="resetTimeout(); this.parentElement.parentElement.parentElement.style.display='none'; return false;">Continue working</a>
        </p>
      </div>
    `

    const main = document.querySelector('main')
    if (main && main.firstChild) {
      main.insertBefore(warning, main.firstChild)
    }

    // Auto-hide warning after showing
    setTimeout(() => {
      if (warning.parentNode) {
        warning.parentNode.removeChild(warning)
      }
    }, 30000) // Hide after 30 seconds
  }

  function resetTimeout() {
    if (timeoutWarning) clearTimeout(timeoutWarning)
    if (sessionTimeout) clearTimeout(sessionTimeout)

    // Show warning after 55 minutes (3300 seconds)
    timeoutWarning = setTimeout(showTimeoutWarning, 3300000)

    // Redirect after 60 minutes (3600 seconds)
    sessionTimeout = setTimeout(() => {
      window.location.href = '/session-expired'
    }, 3600000)
  }

  // Initialize timeout
  resetTimeout()

  // Reset timeout on user activity
  ['click', 'keypress', 'scroll', 'mousemove'].forEach(event => {
    document.addEventListener(event, resetTimeout, true)
  })

  // Enhance form validation
  const forms = document.querySelectorAll('form')
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      // Clear any existing error styling before validation
      const errorInputs = form.querySelectorAll('.govuk-input--error, .govuk-textarea--error, .govuk-select--error')
      errorInputs.forEach(input => {
        input.classList.remove('govuk-input--error', 'govuk-textarea--error', 'govuk-select--error')
      })
    })
  })

  // Focus management for error summaries
  const errorSummary = document.querySelector('.govuk-error-summary')
  if (errorSummary) {
    errorSummary.focus()
  }

})

// Global function for timeout reset (called from warning banner)
window.resetTimeout = function() {
  // This will be overwritten by the DOMContentLoaded listener
}
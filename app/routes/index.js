const express = require('express')
const { body, validationResult } = require('express-validator')
const router = express.Router()

// Validation middleware
const validateEmployeeDetails = [
  body('employeeName').notEmpty().withMessage('Enter the employee\'s full name'),
  body('employeeAddress').notEmpty().withMessage('Enter the employee\'s address'),
  body('nationalInsurance').matches(/^[A-CEGHJ-PR-TW-Z]{1}[A-CEGHJ-NPR-TW-Z]{1}[0-9]{6}[A-D]{1}$/)
    .withMessage('Enter a National Insurance number in the correct format'),
  body('payrollNumber').optional(),
  body('employerName').notEmpty().withMessage('Enter the employer\'s name'),
  body('employerAddress').notEmpty().withMessage('Enter the employer\'s address'),
  body('employerPAYE').matches(/^[0-9]{3}\/[A-Z0-9]{1,10}$/)
    .withMessage('Enter a PAYE reference in the correct format')
]

// Start page
router.get('/', (req, res) => {
  res.render('index.html', {
    pageTitle: 'Report expenses and benefits for employees (P11D)'
  })
})

// Employee details
router.get('/employee-details', (req, res) => {
  const errors = req.session.errors
  res.render('employee-details.html', {
    pageTitle: 'Employee and employer details',
    formData: req.session.formData || {},
    errors: errors && Object.keys(errors).length > 0 ? errors : null
  })
  delete req.session.errors
})

router.post('/employee-details', validateEmployeeDetails, (req, res) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    req.session.errors = errors.mapped()
    return res.redirect('/employee-details')
  }

  req.session.formData = {
    ...req.session.formData,
    employeeDetails: req.body
  }

  res.redirect('/benefit-categories')
})

// Benefit categories selection
router.get('/benefit-categories', (req, res) => {
  if (!req.session.formData?.employeeDetails) {
    return res.redirect('/employee-details')
  }

  const errors = req.session.errors
  res.render('benefit-categories.html', {
    pageTitle: 'What benefits did you provide?',
    formData: req.session.formData || {},
    errors: errors && Object.keys(errors).length > 0 ? errors : null
  })
  delete req.session.errors
})

router.post('/benefit-categories', (req, res) => {
  const selectedCategories = Array.isArray(req.body.categories) ? req.body.categories : [req.body.categories]

  if (!selectedCategories || selectedCategories.length === 0) {
    req.session.errors = { categories: { msg: 'Select at least one benefit category' } }
    return res.redirect('/benefit-categories')
  }

  req.session.formData = {
    ...req.session.formData,
    selectedCategories: selectedCategories.filter(Boolean)
  }

  // Redirect to first selected category
  const firstCategory = selectedCategories.find(Boolean)
  res.redirect(`/benefits/${firstCategory}`)
})

// Company car benefits
router.get('/benefits/company-car', (req, res) => {
  const errors = req.session.errors
  res.render('benefits/company-car.html', {
    pageTitle: 'Company car details',
    formData: req.session.formData || {},
    errors: errors && Object.keys(errors).length > 0 ? errors : null
  })
  delete req.session.errors
})

router.post('/benefits/company-car', [
  body('make').notEmpty().withMessage('Enter the car make'),
  body('model').notEmpty().withMessage('Enter the car model'),
  body('registration').notEmpty().withMessage('Enter the registration number'),
  body('cashEquivalent').isNumeric().withMessage('Enter a valid cash equivalent amount'),
  body('fuelBenefit').optional().isNumeric().withMessage('Enter a valid fuel benefit amount')
], (req, res) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    req.session.errors = errors.mapped()
    return res.redirect('/benefits/company-car')
  }

  req.session.formData = {
    ...req.session.formData,
    companyCar: req.body
  }

  res.redirect('/next-section')
})

// Medical insurance
router.get('/benefits/medical-insurance', (req, res) => {
  const errors = req.session.errors
  res.render('benefits/medical-insurance.html', {
    pageTitle: 'Medical insurance',
    formData: req.session.formData || {},
    errors: errors && Object.keys(errors).length > 0 ? errors : null
  })
  delete req.session.errors
})

router.post('/benefits/medical-insurance', [
  body('cashEquivalent').isNumeric().withMessage('Enter a valid cash equivalent amount')
], (req, res) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    req.session.errors = errors.mapped()
    return res.redirect('/benefits/medical-insurance')
  }

  req.session.formData = {
    ...req.session.formData,
    medicalInsurance: req.body
  }

  res.redirect('/next-section')
})

// Navigation helper
router.get('/next-section', (req, res) => {
  const selectedCategories = req.session.formData?.selectedCategories || []
  const completedSections = Object.keys(req.session.formData || {}).filter(key =>
    key !== 'employeeDetails' && key !== 'selectedCategories'
  )

  const remaining = selectedCategories.filter(category =>
    !completedSections.includes(category.replace('-', ''))
  )

  if (remaining.length > 0) {
    res.redirect(`/benefits/${remaining[0]}`)
  } else {
    res.redirect('/check-answers')
  }
})

// Check answers
router.get('/check-answers', (req, res) => {
  if (!req.session.formData?.employeeDetails) {
    return res.redirect('/employee-details')
  }

  res.render('check-answers.html', {
    pageTitle: 'Check your answers',
    formData: req.session.formData
  })
})

router.post('/check-answers', (req, res) => {
  // In a real service, this would submit to HMRC systems
  res.redirect('/confirmation')
})

// Confirmation
router.get('/confirmation', (req, res) => {
  const referenceNumber = 'P11D-' + Date.now()

  res.render('confirmation.html', {
    pageTitle: 'P11D submitted successfully',
    referenceNumber: referenceNumber
  })

  // Clear session data
  req.session.destroy()
})

module.exports = router
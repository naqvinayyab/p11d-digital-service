# P11D Digital Service - Accessibility Testing Checklist

## WCAG 2.2 AA Compliance Checklist

### ✅ Keyboard Navigation
- [ ] All interactive elements are keyboard accessible
- [ ] Tab order follows logical reading order
- [ ] Focus indicators are clearly visible
- [ ] Skip links work correctly
- [ ] No keyboard traps present

### ✅ Screen Reader Compatibility
- [ ] Page titles are descriptive and unique
- [ ] Headings follow hierarchical structure (h1 → h2 → h3)
- [ ] Form labels are properly associated with inputs
- [ ] Error messages are linked to form fields
- [ ] Landmarks (main, nav, etc.) are properly used
- [ ] Alt text provided for images (none in this service)

### ✅ Visual Design
- [ ] Color contrast meets WCAG AA standards (4.5:1 normal text, 3:1 large text)
- [ ] Information not conveyed by color alone
- [ ] Text can be resized up to 200% without loss of functionality
- [ ] Content reflows properly on small screens
- [ ] High contrast mode supported

### ✅ Forms & Error Handling
- [ ] Required fields are clearly marked
- [ ] Field format requirements explained
- [ ] Error messages are descriptive and helpful
- [ ] Errors are announced to screen readers
- [ ] Fieldsets and legends used for grouped inputs

### ✅ Content & Language
- [ ] Language of page specified (lang="en")
- [ ] Headings describe topic or purpose
- [ ] Link text describes destination
- [ ] Instructions provided where needed
- [ ] Content written in plain English

### ✅ Interaction & Timing
- [ ] Session timeout warnings provided
- [ ] No auto-playing content
- [ ] Moving content can be paused/stopped
- [ ] Users can control timing

## Automated Testing Tools

### Run these tools:
- **axe-core**: Browser extension for accessibility testing
- **WAVE**: Web accessibility evaluation tool
- **Lighthouse**: Accessibility audit in Chrome DevTools
- **Pa11y**: Command-line accessibility testing

### Manual Testing Required:
1. **Keyboard-only navigation**
2. **Screen reader testing** (NVDA, JAWS, VoiceOver)
3. **High contrast mode**
4. **Zoom to 200%**
5. **Mobile device testing**

## Government Accessibility Requirements

### Digital Service Standard
- [x] Meet WCAG 2.2 AA standards
- [x] Work without JavaScript (progressive enhancement)
- [x] Accessible by keyboard
- [x] Compatible with assistive technologies
- [x] Clear and simple language

### Accessibility Statement Requirements
Service must include:
- [ ] Accessibility statement page
- [ ] Contact method for accessibility issues
- [ ] Known accessibility issues documented
- [ ] Testing methodology described

## Test with Real Users
- [ ] Test with users who use assistive technologies
- [ ] Test with users who have various disabilities
- [ ] Gather feedback on usability and comprehension

## Performance Requirements
- [ ] Pages load in under 3 seconds on 3G
- [ ] Service works on older devices/browsers
- [ ] Progressive enhancement implemented

## Browser & Device Testing

### Required Browsers (latest 2 versions):
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Internet Explorer 11 (if still required)

### Required Devices:
- [ ] iPhone/iOS Safari
- [ ] Android devices
- [ ] Tablets (iPad, Android)
- [ ] Desktop/laptop screens

## GOV.UK Design System Compliance
- [x] Uses GOV.UK Frontend components
- [x] Follows GOV.UK Design System patterns
- [x] Implements error handling patterns
- [x] Uses correct typography scale
- [x] Implements proper spacing and layout

## Security & Privacy
- [x] Forms protected against CSRF
- [x] Content Security Policy implemented
- [x] Session management with timeouts
- [x] No personal data logged unnecessarily
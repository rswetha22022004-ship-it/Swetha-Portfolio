# EmailJS Integration — Task Tracker

## Goal
When someone submits the contact form on the portfolio, the message is delivered to Swetha's email inbox using EmailJS.

## Steps

- [x] **Step 1:** Install `@emailjs/browser` package in `swetha-portfolio/`
- [x] **Step 2:** Create `.env` template with `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` placeholders (already git-ignored)
- [x] **Step 3:** Update `src/components/Contact.jsx`:
  - Import `emailjs` and initialize with the public key
  - Replace the simulated submit with a real `emailjs.send()` call
  - Send `name`, `email`, `message` from the form
  - Show success toast on success, error toast on failure
  - Keep loading state on the button while sending
- [x] **Step 4:** Update `src/components/Toast.jsx` to support success + error variants (green check / red alert icon)
- [x] **Step 5:** Update `README.md` with complete EmailJS setup instructions
- [x] **Step 6:** Verify build passes (`npm run build` succeeded)

## Completed
- [x] Real EmailJS credentials confirmed present in `swetha-portfolio/.env` (all three keys have values)
- [x] Updated `src/components/Contact.jsx` to pass `to_email: profile.email` so messages are routed to `r.swetha22022004@gmail.com`
- [x] Verified production build passes (`npm run build` succeeded)

## Remaining (requires user action on emailjs.com dashboard)
- [ ] Confirm the EmailJS email template's "To Email" field is set to `{{to_email}}` (or `r.swetha22022004@gmail.com`) so messages are delivered to Swetha's inbox


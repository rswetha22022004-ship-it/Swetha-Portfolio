# Swetha R — Portfolio

A premium, animated developer portfolio built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **React Icons** — content auto-filled from the uploaded resume and photo.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/` — deploy that folder to Vercel, Netlify, or any static host.

## What's inside

- `src/data/portfolioData.js` — every piece of text on the site (name, projects, skills, education, etc.) lives here. Edit this one file to update content anywhere on the site.
- `src/assets/profile.jpg` — your uploaded photo, used in the Hero, About, and Contact sections.
- `public/Swetha-R-Resume.pdf` — your uploaded resume, wired to the "Download Resume" buttons.
- `src/components/` — one component per section (Hero, About, Skills, Projects, Experience, Education, Certifications, Services, Contact, Footer, Navbar) plus small pieces (Loader, CustomCursor, ScrollProgress, ParticlesBackground, Toast).

## Notes & next steps

- **Contact form**: wired to **EmailJS** — when someone submits the contact form, the message is delivered straight to your email inbox. See the [EmailJS setup](#emailjs-setup) section below for how to configure your credentials.
- **GitHub / Live Demo links**: project cards link to your GitHub profile by default — open `src/data/portfolioData.js` and fill in each project's real repo/demo URL.
- **Profile photo styling**: the photo already has a clean light background, so it's used as-is with a glowing gradient ring, glass card, and floating animation. If you'd like a fully transparent cutout, run it through a background-removal tool (e.g. remove.bg) and swap the file in `src/assets/profile.jpg`.
- **Colors**: the dark theme (indigo `#6366F1`, purple `#8B5CF6`, cyan `#06B6D4` on `#050816`) is defined in `tailwind.config.js` — change it there to re-theme the whole site.

## EmailJS Setup

The contact form uses [EmailJS](https://www.emailjs.com) to send messages directly to your inbox — no backend required.

### 1. Create a free EmailJS account

Go to [emailjs.com](https://www.emailjs.com) and sign up (free plan allows 200 emails/month).

### 2. Add an Email Service

- In the EmailJS dashboard, go to **Email Services** → **Add New Service**.
- Pick your provider (Gmail, Outlook, etc.) and connect your account.
- Copy the **Service ID** (e.g. `service_abc123`) — you'll need it below.

### 3. Create an Email Template

- Go to **Email Templates** → **Create New Template**.
- In the template, use the variables from the form. A typical template:

  - **Subject**: `New message from {{name}}`
  - **Content**:
    ```
    Name: {{name}}
    Email: {{email}}
    Message: {{message}}
    ```
- Copy the **Template ID** (e.g. `template_xyz789`).

### 4. Get your Public Key

- Go to **Account** → **General** → **API Keys** (or "Public Key").
- Copy the **Public Key** (a long alphanumeric string).

### 5. Configure the `.env` file

Create a `.env` file in the `swetha-portfolio/` folder (a template already exists):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the placeholder values with your real credentials, then restart the dev server:

```bash
npm run dev
```

> **Security note**: `VITE_` variables are exposed in the browser, which is fine for EmailJS — it's protected by EmailJS's allowlist of verified email addresses/domains (the sender is never exposed). The `.env` file is already in `.gitignore` so your keys never get committed.

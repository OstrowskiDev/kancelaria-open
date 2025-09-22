# Law Firm Website – Ciesielska & Markiewicz (Public Repository)

⚠️ **Important notice**  
This repository contains **only the public (frontend) part** of the project.  
For security reasons, all backend logic, API endpoints, validation rules, rate limiting, API keys, and sensitive code were removed.  

👉 The live version of the website is available here:  
[https://kancelaria-ciesielskamarkiewicz.com.pl/](https://kancelaria-ciesielskamarkiewicz.com.pl/)

This repository **will not run locally** via `npm run dev`.  
Its purpose is to demonstrate **code quality, architecture, and technologies used**, not to provide a runnable app.  
If you’re interested in backend code examples, please check my other repositories:  
- [Readit (Reddit-Inspired App)](https://github.com/OstrowskiDev/readit)  
- [Tailwind Colors Manger](https://github.com/OstrowskiDev/color-palette-open)  

---

## Project Overview

This is the official website for the law firm of attorney Judyty Ciesielska and attorney Katarzyna Markiewicz.  
The entire project (frontend + backend + infrastructure) was developed solely by me using modern web technologies.

I also managed the domain purchase, hosting service setup, and integrated the domain with email services.

---

## Technologies Used

- **Frontend & Backend**: Next.js (App Router)
- **Hosting**: DigitalOcean App Platform (VPS)
- **Core Technologies**: HTML, CSS, JavaScript, React, Next.js
- **Styling**: Tailwind CSS, PostCSS
- **Testing**: Cypress (automation testing)
- **CMS**: Contentful
- **Third-party Services**:
  - Google Maps JS API (location display)
  - Google ReCAPTCHA v2 (spam protection in forms)
  - SendGrid (email handling for the contact form)
  - Google Cloud API Keys & Google Cloud Pub/Sub (budget monitoring and automatic API key deactivation in case of an attack)
- **Networking & Requests**:
  - Axios & Fetch API (data fetching and API communication)
  - GraphQL (queries for Contentful API)

---

## Security Measures

Although the sensitive implementation is not included in this public repo, the production website features:

- **Honeypot method** (spam bot prevention)  
- **Rate limiting** (protection against brute-force and excessive requests)  
- **User input validation** (frontend and backend protection)  
- **Google ReCAPTCHA v2** for spam protection in forms  
- **Automatic API key deactivation** in case of suspicious activity  

These measures ensure that the website is secure and robust, especially around the contact form.

---

## Content Management & Dynamic Updates

The website content is managed via Contentful, allowing attorneys to add and modify information dynamically.  
The architecture follows this flow:

1. Content is fetched via API requests from Contentful.  
2. When content is updated, a Contentful Webhook triggers a request to the server.  
3. This request clears the cache, ensuring fresh data is generated on the next user visit.  

---

## Rendering Strategy

- **Static Site Generation (SSG)**: Most elements are pre-generated during build time for optimal performance.  
- **Server-Side Rendering (SSR)**: Used for API endpoints and dynamic content such as publication pages.  

---

## User Input Validation

Validation rules were implemented on both frontend and backend to protect against malformed or malicious data:

- form data validation and GDPR compliance
- Bot protection: JavaScript validation + hidden fields  

---

## Code Availability

For security reasons, the following parts of the codebase are not included in this repository:

- API keys  
- Server-side form validation logic  
- API endpoints handling budget alerts from Google Cloud API / PubSub  
- Rate limiting implementation  

---

## Design & Development Practices

- **Custom UI/UX**: Entire design (including layout and icons) created by me  
- **Responsive Design**: Fully responsive, built with CSS Flexbox and media queries  
- **Code Formatting**: Prettier and PostCSS for consistency and maintainability  
- **Optimized SVGs**: Cleaned from unnecessary metadata  
- **Next.js Caching Optimization**:  
  - Static generation for most of the site  
  - Contentful fetches only when updates are signaled via Webhook  

---

## Summary

This project demonstrates modern web development practices by combining performance, security, and dynamic content management to deliver a professional experience for legal clients.  
While this repository does not include backend or security-sensitive code, it reflects the structure, design, and technologies behind the official law firm website.

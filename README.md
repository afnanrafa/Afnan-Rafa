# Afnan Rafa - Portfolio

A single-page portfolio built with plain HTML, CSS and JavaScript. No build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.
Fonts (Playfair Display, DM Sans) load from Google Fonts; the site falls back to Georgia/system fonts offline.

## Customize
| What | Where |
|---|---|
| Profile photo | Replace `assets/images/profile.jpg` (about 1000x1100) and `profile-small.jpg` (about 500x550) |
| **Projects** | Edit `js/projects-data.js`. Add/remove blocks, change title, category, description, tools, image. Put images in `assets/projects/` |
| CV | Replace `assets/documents/afnan-rafa-cv.pdf` (keep the file name) |
| Experience dates, institution, testimonials, article links | Search `index.html` for `[` placeholders and `EDIT:` comments |
| Colours | CSS variables at the top of `css/style.css` |
| Contact form | `js/contact.js`: set `FORM_ENDPOINT` (Formspree) to send directly; empty = mailto fallback |
| WhatsApp | `js/contact.js`: set `WHATSAPP_NUMBER` (digits with country code) |

## Adding a project
Copy one block in `js/projects-data.js`, set `image`, `title`, `category` (poster, brochure, cv, logo, social), and `placeholder: false`. New filter tabs go in `window.CATEGORIES` in the same file.

## Deploy
Upload the folder to Netlify, Vercel, GitHub Pages or any static host.

## External resources
Only Google Fonts. No JavaScript libraries.

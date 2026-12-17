# NOVA One — Product Landing Page

A responsive product landing page built with **HTML, CSS, JavaScript and Vite**. This is a student concept project created for the Product Landing Page assignment.

## Features

- Responsive, column-based layout for desktop, tablet and mobile
- Product hero section and image-led feature cards
- Product details and specification list
- Interactive finish/color selector
- Functional front-end shopping bag with finish variants, quantity controls, subtotal and remove option
- Expandable/collapsible product specification rows
- Newsletter form with email validation and success message
- Mobile navigation menu
- Accessible labels, status messages and reduced-motion support

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- Vanilla JavaScript
- Vite (local development server and production build)

No backend or database is required. The shopping bag and newsletter interactions are front-end demonstrations only; they do not process real payments or store subscriber data.

## Requirements

- Node.js LTS (includes npm)
- Visual Studio Code
- A modern browser
- Internet connection for the remote Unsplash images and Google Fonts

## Run locally

1. Download and extract the project ZIP.
2. Open the extracted `product-landing-page` folder in VS Code.
3. Open the VS Code terminal: **Terminal → New Terminal**.
4. Confirm Node.js and npm are installed:

   ```bash
   node -v
   npm -v
   ```

5. Install the project dependency:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the local URL printed in the terminal (usually `http://localhost:5173`).

Stop the server with `Ctrl + C`.

## Production build

Run:

```bash
npm run build
```

Vite creates the production website in the `dist` folder. To preview that build locally:

```bash
npm run preview
```

## Suggested manual test checklist

- [ ] Open the page at desktop width and check all sections.
- [ ] Resize to tablet and mobile widths; confirm there is no horizontal overflow.
- [ ] Open and close the mobile navigation.
- [ ] Click each navigation link and confirm it scrolls to the correct section.
- [ ] Select each product finish; confirm the selected state and text update.
- [ ] Click **Add to bag**; confirm the live message and item count update.
- [ ] Submit the newsletter form with an invalid email; confirm browser validation.
- [ ] Submit with a valid email; confirm the demo success message.
- [ ] Run `npm run build`; confirm the command completes without errors.

## Project structure

```text
product-landing-page/
├── index.html
├── package.json
├── README.md
├── .gitignore
├── public/
└── src/
    ├── main.js
    └── style.css
```

## GitHub submission

Create a **public** repository on GitHub, for example `product-landing-page`.

From the project folder, run:

```bash
git init
git add .
git commit -m "Build responsive NOVA product landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/product-landing-page.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not upload `node_modules` or `dist`; `.gitignore` excludes them.

## Submission items

1. Public GitHub repository URL.
2. Screenshot(s) showing the desktop and mobile layouts, or a short demo video.
3. This README containing setup, features and test instructions.

## Image and content note

The NOVA brand, product copy, price and product specifications are fictional sample content for this assignment. Product photography is loaded from Unsplash URLs. Replace the sample content if your instructor has assigned a specific real product.

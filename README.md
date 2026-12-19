# NOVA One — Product Landing Page

A modern, responsive product landing page for **NOVA One**, a fictional premium wireless headphone brand. This project was developed using HTML, CSS, JavaScript and Vite as part of a Product Landing Page assignment.

The website features a clean, column-based layout, product highlights, interactive product selection, a front-end shopping bag and responsive navigation.

## 🌐 Live Website

- **Live Demo:** [https://nova-product-landing-page.vercel.app/](https://nova-product-landing-page.vercel.app/)
- **GitHub Repository:** [https://github.com/afrid786874/nova-product-landing-page](https://github.com/afrid786874/nova-product-landing-page)
- **Deployment Platform:** Vercel

## 🖥️ Website Screenshots

### Desktop View

![NOVA One Desktop Website](screenshots/desktop.png)

### Mobile View

![NOVA One Mobile Website](screenshots/mobile.jpeg)

## ✨ Features

- Responsive, column-based layout for desktop, tablet and mobile devices.
- Modern product hero section with product imagery.
- Image-led product feature cards.
- Product details and specifications.
- Interactive product finish and colour selector.
- Front-end shopping bag with product finish variants.
- Shopping bag quantity controls and subtotal calculation.
- Remove products from the shopping bag.
- Expandable and collapsible product specification sections.
- Newsletter form with email validation and success message.
- Responsive mobile navigation menu.
- Accessible labels and status messages.
- Reduced-motion support for improved accessibility.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactive functionality |
| CSS Grid | Column-based layout |
| Flexbox | Flexible component alignment |
| Vite | Development server and production build |
| GitHub | Source code hosting |
| Vercel | Website deployment |

## 📋 Requirements

Before running the project locally, make sure you have:

- Node.js LTS installed.
- npm (included with Node.js).
- Visual Studio Code or another code editor.
- A modern web browser.
- Internet connection for remote Unsplash images and Google Fonts.

## 🚀 Run the Project Locally

### 1. Clone the repository

Open PowerShell or a terminal and execute:

```bash
git clone https://github.com/afrid786874/nova-product-landing-page.git
```

### 2. Navigate to the project directory

```bash
cd nova-product-landing-page
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the website

Open the local URL displayed in the terminal. Usually:

```text
http://localhost:5173/
```

To stop the development server, press `Ctrl + C`.

## 🏗️ Production Build

To generate an optimised production build, execute:

```bash
npm run build
```

Vite generates the production files inside the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## 🧪 Testing Checklist

The following checks can be used to evaluate the website:

- [ ] Verify the website at desktop screen sizes.
- [ ] Verify responsive behaviour at tablet and mobile screen sizes.
- [ ] Check for unwanted horizontal scrolling.
- [ ] Open and close the mobile navigation menu.
- [ ] Verify that navigation links move to the correct sections.
- [ ] Select different product finishes and verify the selected state.
- [ ] Add a product to the shopping bag.
- [ ] Verify shopping bag item count and subtotal.
- [ ] Test quantity controls and product removal.
- [ ] Expand and collapse product specification sections.
- [ ] Submit the newsletter form with an invalid email.
- [ ] Submit the newsletter form with a valid email and verify the demo success message.
- [ ] Run `npm run build` and verify that the build completes successfully.

## 📁 Project Structure

```text
nova-product-landing-page/
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
│
├── src/
│   ├── main.js
│   └── style.css
│
└── screenshots/
    ├── desktop.png
    └── mobile.jpeg
```

## ⚠️ Project Limitations

- This is a frontend demonstration project.
- No backend server or database is connected.
- Product information, pricing and specifications are fictional sample content.
- The shopping bag operates on the frontend and does not provide real order processing.
- Checkout does not process actual payments.
- Newsletter submissions are not stored or sent to a mailing service.
- Product photography is loaded from Unsplash URLs.

## 🔮 Future Enhancements

- Backend and database integration.
- User registration and authentication.
- Real payment gateway integration.
- Order management and tracking.
- Product inventory management.
- Newsletter subscription service integration.

## 📦 Submission Details

**Project Name:** NOVA One — Product Landing Page

**Project Type:** Frontend Web Development

**Repository:** [GitHub Repository](https://github.com/afrid786874/nova-product-landing-page)

**Live Website:** [Vercel Deployment](https://nova-product-landing-page.vercel.app/)

**Screenshots:** Desktop and mobile website screenshots are available in the `screenshots` directory.

## 📝 Image and Content Disclaimer

NOVA One is a fictional headphone brand created for educational and demonstration purposes. The product name, brand identity, descriptions, pricing and specifications are sample content and do not represent an actual commercial product.

Product photography is sourced from Unsplash. This project is intended for educational purposes as part of a frontend product landing page assignment.

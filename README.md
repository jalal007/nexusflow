# NexusFlow

[![React](https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-3%2B-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-Frontend_Build_Tool-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

> A modern, responsive engineering workflow platform landing page built
> with React.js and Tailwind CSS.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Mind Map](#-mind-map)
- [Folder Structure](#-folder-structure)
- [Demo / Screenshot](#-demo--screenshot)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Architecture](#-project-architecture)
- [Contribution](#-contribution)
- [License](#-license)
- [Credits / References](#-credits--references)

---

## 🧭 Project Overview

**NexusFlow** is a modern SaaS-style frontend project. The project demonstrates how a static landing-page design can be organized into reusable React components with centralized data.

The main sections include:

- Navigation
- Brand showcase
- Features
- Solutions
- Customer testimonials
- Pricing
- FAQ
- Statistics and supporting content

The project follows a **data-driven component architecture**. Repeated
UI elements are represented as arrays of objects in `src/data.js` and
rendered with React's `.map()` method.

---

## 🧠 Mind Map

```text
NexusFlow
│
├── Navigation
│   └── Menu
│
├── Brand Showcase
│   └── Brand Logos
│
├── Features
│   ├── Automations
│   ├── Canvas
│   ├── Analytics
│   ├── Compliance
│   ├── Ecosystem
│   └── Pipelines
│
├── Solutions
│   ├── Automated Workflows
│   └── Observability
│
├── Customers
│   └── Testimonials
│       ├── Testimonial Card
│       └── Customer Profile
│
├── Pricing
│   ├── Monthly Billing
│   ├── Annual Billing
│   ├── Hobby
│   ├── Pro
│   └── Enterprise
│
├── FAQ
│   └── FAQ Items
│       ├── Question
│       └── Expandable Answer
│
└── React Architecture
    ├── Components
    ├── Centralized Data
    ├── Props
    ├── .map()
    └── React State
```

---

## 📁 Folder Structure

Recommended project structure:

```text
rnext-assignment-1/
├── public/
│   └── assets/
│       ├── icons/
│       │   ├── arrow-right.svg
│       │   ├── check.svg
│       │   ├── chevron-down.svg
│       │   ├── globe.svg
│       │   ├── shield.svg
│       │   ├── sparkles.svg
│       │   └── zap.svg
│       │
│       ├── images/
│       │   ├── avatar-1.svg
│       │   ├── avatar-2.svg
│       │   └── avatar-3.svg
│       │
│       └── logos/
│           ├── acme.svg
│           ├── linear.svg
│           ├── pulse.svg
│           ├── novasphere.svg
│           ├── cloudforge.svg
│           └── devmatrix.svg
│
├── src/
│   ├── components/
│   │   ├── FeatureCard.jsx
│   │   ├── Features.jsx
│   │   ├── CustomersCard.jsx
│   │   ├── Customers.jsx
│   │   ├── PricingCard.jsx
│   │   ├── Pricing.jsx
│   │   ├── Navbar.jsx
│   │   ├── Faq.jsx
│   │   └── ...
│   │
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

### Asset Convention

Assets are stored inside `public/assets/`, so they can be referenced
from React/data files using root-based paths:

```js
"/assets/icons/check.svg";
```

instead of:

```js
"./assets/icons/check.svg";
```

---

## 🖥️ Demo / Screenshot

### Live Demo

Add the deployed project URL here:

```text
https://rnext-assignment-1-jalal.vercel.app/
```

---

## ✨ Features

### 🎨 Modern UI

- Dark SaaS-style interface
- Responsive layout
- Tailwind CSS utility classes
- Clean typography and spacing
- Responsive grids for cards and content

### 🧩 Reusable React Components

Repeated UI is extracted into reusable components.

Examples:

```text
FeatureCard
CustomersCard
PricingCard
```

Each component receives its content through props.

### 📦 Centralized Data

Repeated content is maintained in:

```text
src/data.js
```

For example:

```js
export const Features = [
  {
    id: 1,
    category: "AUTOMATIONS",
    title: "AI-Driven Sprints",
    description: "...",
  },
];
```

### 🔄 Data-Driven Rendering

Repeated components are rendered with `.map()`:

```jsx
{
  features.map((feature) => <FeatureCard key={feature.id} {...feature} />);
}
```

This makes it easy to add, remove, or modify items without duplicating
JSX.

### 📱 Responsive Design

The interface adapts to:

- Mobile devices
- Tablets
- Desktop screens

using Tailwind CSS responsive utilities.

---

## 🛠️ Tech Stack

Technology Purpose

---

React.js UI component architecture
JavaScript ES6+ Application logic
Tailwind CSS Styling and responsive layout
Vite Development server and build tooling
HTML5 Page structure
SVG Icons, logos, and avatars

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/jalal007/rnext-assignment-1.git
```

### 2. Move into the project directory

```bash
cd rnext-assignment-1
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL, typically:

```text
http://localhost:5173/
```

### 5. Create a production build

```bash
npm run build
```

---

## 🏗️ Project Architecture

The project uses a simple separation between **data**, **section
components**, and **reusable UI components**.

```text
                 src/data.js
                     │
                     ▼
             Array of Objects
                     │
                     ▼
              Section Component
                     │
                  .map()
                     │
                     ▼
             Reusable Component
                     │
                   Props
                     │
                     ▼
                   UI
```

---

## 🤝 Contribution

Contributions are welcome.

### 1. Fork the repository

Create your own fork of the project.

### 2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

### 3. Make your changes

Follow the existing React and Tailwind CSS structure.

For repeated UI:

- Add data to `src/data.js`
- Create a reusable component
- Pass data through props
- Render repeated items with `.map()`
- Avoid duplicating identical JSX

### 4. Test the project

```bash
npm run build
```

Make sure the project builds successfully before submitting a pull
request.

### 5. Commit your changes

```bash
git add .
git commit -m "feat: add new feature"
```

### 6. Push your branch

```bash
git push origin feature/new-feature
```

### 7. Open a Pull Request

Describe:

- What was changed
- Why the change was needed
- Any relevant UI or behavior changes

---

## 📄 License

This project is licensed under the **MIT License**.

You may use, modify, and distribute the project according to the terms
of the MIT License.

Add the complete license text to a `LICENSE` file in the repository.

---

## 🙏 Credits / References

### Technologies

- [React](https://react.dev/) --- UI library
- [Tailwind CSS](https://tailwindcss.com/) --- Utility-first CSS
  framework
- [Vite](https://vite.dev/) --- Frontend build tool
- [MDN Web Docs](https://developer.mozilla.org/) --- JavaScript and
  web development reference

### Icons & Assets

Project icons, logos, avatars, and other visual assets should be
credited here according to their actual source and license.

If external assets are used, replace this section with the specific
asset provider and license information.

---

## 👨‍💻 Development Notes

This project is structured as a learning-friendly React implementation
of a modern SaaS landing page.

The main React concepts demonstrated include:

- Functional components
- Props
- Reusable components
- Array of objects
- `.map()` rendering
- React `useState`
- Conditional rendering
- Dynamic class names
- Accessibility attributes
- Tailwind CSS responsive utilities
- Centralized application data

The primary architectural principle is:

> **Keep reusable content in data, keep UI in components, and connect
> them through props.**

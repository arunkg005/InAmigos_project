# InAmigos NGO Web Platform - Redesign Proposal Concept 🌐✨

This repository contains a modern, production-grade frontend redesign concept built for the **InAmigos Foundation** web platform. The project was created as a voluntary initiative to translate the findings of a technical UX/UI and security audit into live-deployed, practical improvements.

> [!IMPORTANT]
> **Safety Disclaimer:** This is a redesign concept proposal and **not** the official live website. It is configured with `noindex, nofollow` meta tags and visible disclaimer banners to protect the official NGO site's search engine optimizations (SEO) and branding.

---

## 🎨 Core Visual & Functional Features

### 1. Modern UI/UX Refinements
* **Responsive Visuals:** Fully responsive grids and containers tailored for desktop and mobile viewports.
* **Refined Navigation:** A cleaned top header bar containing horizontal social integrations, padded menu routes, and an highlighted **"Donate Now"** CTA button.
* **Hero Slideshow:** A smooth, cross-fading carousel background representing key NGO focus areas (food distribution, child education, animal relief).

### 2. Staff Login & Admin CRM Dashboard
* **CTA Isolation:** Automatically hides public donation prompts inside the staff workspace to maintain focus.
* **Credential Panel Helper:** A developer-friendly presets helper toggled by clicking the user shield icon, simplifying credentials testing.
* **Dynamic Analytics:** Rendered using lightweight dynamic SVG charts calculating campaign distribution, donor status, and total funds.
* **Volunteer & Inquiry CRM:** Added matching category filters (All, Read, Unread) and text wrapper blocks to prevent UI breaks on long messages.

### 3. Interactive Sandbox Payment Gateway
* **Multi-Method Simulation:** Test checkout payment pathways simulating real-world transaction flows (UPI, credit/debit card details validation, and NetBanking).
* **Tax Calculator (80G Exemption):** Includes a real-time tax exemption calculation widget for donors inputting their PAN number.
* **Receipt Exporter:** A print-ready transaction receipt automatically fires after a successful simulated donation, allowing users to save official certificates as PDFs.

---

## 💻 Tech Stack & Architecture

* **Framework:** ReactJS (v18+) & Vite
* **Styling:** Vanilla CSS (cohesive emerald & dark UI tokens)
* **Icons:** React Icons
* **Mock Database:** LocalStorage state-driven CRUD CRM operations

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) installed.

### Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/arunkg005/InAmigos_project.git
   cd InAmigos_project/Website
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server locally:
   ```bash
   npm run dev
   ```
4. Build the production package:
   ```bash
   npm run build
   ```
   *The compiled production files will be output to the `Website/dist` directory.*

---

## 🤖 AI Assistance
This proposal was developed utilizing **Antigravity**, a paired AI coding assistant, to accelerate user interface generation, check cross-browser mobile layouts, and construct isolated React component scopes.

# Kartik Online Services

A highly professional, fast, and fully responsive digital assistance hub and document consulting portal. Built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide Icons.

## Features
- **Dynamic Light/Dark Mode:** Seamlessly toggles between premium dark and clean light themes with smooth fade/rotate micro-interactions.
- **Mobile Responsive Design:** Streamlined sticky navigation overlays, responsive margins, and an elegant touch-scrollable horizontal categories tab on mobile devices.
- **Professional Animations:** Powered by Framer Motion for scroll-triggered fades, section reveals, and high-quality hover feedback.
- **Direct WhatsApp Actions:** Preconfigured quick-chat links and form triggers targeting specific services seamlessly.

---

## Tech Stack
- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation
1. Clone the repository or navigate to the project directory:
   ```bash
   git clone <your-repository-url>
   cd KartikOnlineServices
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

### Production Build
To compile and optimize the app for production:
```bash
npm run build
```
The optimized files will be outputted to the `dist/` directory, ready to be hosted on any static platform.

---

## How to Deploy on Netlify

Netlify is the perfect hosting platform for static Vite/React apps. Follow these steps to host your site live:

### Method 1: Continuous Deployment via GitHub (Recommended)
1. **Push to GitHub:** Follow the instructions below to upload your project to GitHub.
2. **Connect to Netlify:**
   - Sign up or log in to [Netlify](https://www.netlify.com/).
   - Click **Add new site** → **Import an existing project**.
   - Choose **GitHub** and authorize Netlify.
   - Select your `KartikOnlineServices` repository.
3. **Configure Build Settings:**
   - **Branch to deploy:** `main` (or `master`)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy KartikOnlineServices**. Netlify will build and host your site, automatically updating every time you push new code to GitHub!

### Method 2: Manual Drag & Drop
1. Run the build command locally:
   ```bash
   npm run build
   ```
2. Go to [Netlify App Drop](https://app.netlify.com/drop).
3. Drag and drop the compiled `dist` folder directly onto the page.
4. Your site will be deployed instantly!

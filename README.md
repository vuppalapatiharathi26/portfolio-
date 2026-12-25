# Harathi Vuppalapati: portfolio

React, TypeScript, Three.js and Vite.

## Run

Needs Node 22.12 or newer.

    npm install
    npm run dev       # local development
    npm run build     # type check, then production build into dist/
    npm run preview   # serve the build

## Layout

    index.html
    src/
      main.tsx              entry point
      App.tsx               page sections
      data/resume.ts        all text content: edit this to update the site
      components/
        ContactForm.tsx     contact form
        Greeter.tsx         3D anime character that greets visitors
        Backdrop.tsx        animated grid background
        Stack3D.tsx         draggable 3D stack of skills
        Tilt.tsx            3D tilt and glow cards
        BookingDemo.tsx     double-booking simulation
        EmiDemo.tsx         EMI calculator
      styles/index.css      slate and emerald theme, light and dark

## Contact form

To receive messages, create a form at a service such as Formspree and put its URL in a `.env` file:

    VITE_FORM_ENDPOINT=https://formspree.io/f/your-id

Without it, the form prepares the message for the visitor to copy or email.

## Deploy

Run `npm run build` and upload `dist/` to a static host such as Vercel, Netlify or GitHub Pages.

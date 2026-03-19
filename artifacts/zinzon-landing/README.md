# Zin Zon Pain Relief Oil - Landing Page

A high-converting landing page for Zin Zon Pain Relief Oil, built with React, Vite, and TailwindCSS.

## Tech Stack

- **Frontend**: React 19 (Vite)
- **Styling**: TailwindCSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Project Structure

```text
zinzon-landing/
├── public/              # Static assets (favicon, images)
├── src/
│   ├── components/      # Reusable UI components
│   │   └── ui/          # Radix UI / Shadcn base components
│   ├── sections/        # Page sections (Hero, Features, etc.)
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions and shared logic
│   ├── pages/           # Page-level components
│   ├── App.tsx          # Main application layout
│   └── main.tsx         # Entry point
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
└── vercel.json          # Vercel deployment configuration
```

## Development

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run development server:
   ```bash
   pnpm run dev
   ```

3. Build for production:
   ```bash
   pnpm run build
   ```

## Deployment on Vercel

1. Connect your repository to Vercel.
2. Set the **Root Directory** to `artifacts/zinzon-landing`.
3. The build command (`pnpm run build`) and output directory (`dist`) will be automatically detected.
4. Add any required environment variables in the Vercel dashboard.

## Features

- ⚡ Fast Loading (Vite)
- 📱 Fully Responsive (TailwindCSS)
- 🎨 Modern UI/UX
- 🔄 Smooth Animations (Framer Motion)
- 🛒 Integrated WhatsApp & Checkout Links

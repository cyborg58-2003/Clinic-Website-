# DFJ Clinics (Dr Farha Javaid Clinics | AGW)

> [!NOTE]
> This project has been migrated to **TypeScript** and **TanStack Start**. The codebase has been refactored to use TypeScript for better type safety and maintainability.

Dr Farha Javaid Clinics (AGW) - Pakistan's first certified Aesthetic Gynecologist offering world-class care in Gynecology, Obstetrics & Aesthetic Medicine in Wah Cantt.

## ✨ Features

- **Professional Landing Page**: First impressions matter with a sleek and modern design.
- **Comprehensive Service Listings**: Details on Gynecology, Obstetrics, and Aesthetic Medicine services.
- **Patient Portal & Bookings**: Information on booking appointments and contacting the clinic.
- **Modern UI/UX**: Built with Tailwind CSS v4, Framer Motion, and Radix UI components for an accessible and highly interactive user experience.
- **SSR/SSG Support**: Utilizes TanStack Start for server-side rendering and optimized performance.

## 🚀 Tech Stack

### Frontend & Framework
- **Framework**: [TanStack Start](https://tanstack.com/start) & [Vite](https://vitejs.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) (Accessible components)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Validation**: [Zod](https://zod.dev/)

## 📂 Project Structure

```text
/
├── public/               # Public assets, images (WebP), and icons
├── src/                  # Source code
│   ├── components/       # Reusable React components (Radix UI, TrustCards, etc.)
│   ├── data/             # Static data like blog posts
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions, constants, treatment data
│   ├── routes/           # TanStack router routes
│   ├── router.tsx        # Router configuration
│   ├── server.ts         # Server entry point
│   ├── start.ts          # Start script
│   └── styles.css        # Global CSS (Tailwind)
├── scripts/              # Python utility scripts (Ignored by Git)
├── package.json          # Project dependencies and scripts
└── vite.config.ts        # Vite and TanStack configuration
```

## ⚙️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/)

### 1. Project Setup

Clone the repository and navigate to the project folder:

```bash
npm install
```

### 2. Development Mode

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` (or the port specified by Vite) to view it in the browser.

### 3. Production Build

To build the application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📝 Scripts Reference

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Creates a production build.
- `npm run build:dev`: Creates a development build.
- `npm run preview`: Previews the built application locally.
- `npm run lint`: Runs ESLint to check for code issues.
- `npm run format`: Runs Prettier to format the codebase.

## 📝 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

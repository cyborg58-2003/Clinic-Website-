# DFJ Clinics

> [!NOTE]
> This project has been migrated to **TypeScript**. The codebase has been refactored to use TypeScript for better type safety and maintainability. Please refer to the [TypeScript Migration Guide](./TypeScript%20Migration%20Guide.md) for details on the changes.

A professional dental clinic website with modern features including

## ✨ Features

- **Professional Landing Page**: First impressions matter with a sleek and modern design.
- **Admin Panel**: Manage website content, testimonials, blog posts, and manage appointments.
- **Doctor Dashboard**: View and manage assigned appointments, update availability, and track performance.
- **Patient Portal**: Book appointments, view history, and manage profile.
- **Blog System**: Create and manage blog posts to share insights and updates.
- **Appointment Booking**: Streamlined booking process for patients.

## 🚀 Tech Stack

### Frontend
- **Framework**: [Vite](https://vitejs.dev/) + [Vue 3](https://vuejs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **UI Components**: [Headless UI](https://headlessui.dev/) for accessible, unstyled components.

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **Authentication**: [JWT](https://jwt.io/) and [Bcrypt](https://www.npmjs.com/package/bcrypt)
- **Validation**: [Zod](https://zod.dev/)
- **Storage**: [Cloudinary](https://cloudinary.com/) for media uploads

## 📂 Project Structure

```
/
├── backend/              # Node.js Express API
├── frontend/             # Vue 3 TypeScript Application
├── shared/               # Shared TypeScript interfaces and types
└── .env.example          # Environment variable template
```

## ⚙️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [Cloudinary Account](https://cloudinary.com/) (optional, for media uploads)

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy the environment file:
```bash
cp .env.example .env
```

Edit `.env` with your MongoDB URI and other credentials:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dfj_clinic
JWT_SECRET=your_secret_key

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_secret_key
```

Start the server:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Copy the environment file:
```bash
cp .env.example .env
```

Edit `.env` to match your backend URL:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:
```bash
npm run dev
```

## 🏃 Running the Project

### Development Mode
Start both servers:
```bash
# Backend
cd backend
npm run dev

# Frontend (in a separate terminal)
cd frontend
npm run dev
```

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# Start backend (production mode)
cd backend
npm run build
npm run start
```

## 📝 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

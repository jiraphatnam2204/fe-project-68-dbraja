vercel : https://fe-project-68-dbraja.vercel.app

# Job Fair App

A modern, full-stack web application designed for online job fairs, allowing candidates to explore leading companies and book video interviews directly with HR.

## 🚀 Features

- **User Authentication**: Secure sign-up and login powered by NextAuth.js.
- **Company Discovery**: Browse participating companies and view detailed information about their opportunities.
- **Interview Booking**: Easy-to-use registration system for booking interview slots.
- **Personal Dashboard**: Manage your bookings, update details, or cancel registrations.
- **Admin Statistics**: Comprehensive dashboard for administrators to monitor registration stats and company performance.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS and Material UI.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Material UI (MUI)](https://mui.com/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) with Redux Persist
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Database**: [MongoDB](https://www.mongodb.com/) (via Mongoose)

## 📦 Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd job-fair-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root directory and add the following:

    ```env
    NEXTAUTH_URL=http://localhost:3000
    NEXTAUTH_SECRET=your_nextauth_secret
    BACKEND_URL=your_api_backend_url
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 Scripts

- `npm run dev`: Starts the development server with Turbopack.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 📁 Project Structure

- `src/app`: Next.js App Router pages and API routes.
- `src/components`: Reusable UI components.
- `src/libs`: Utility functions and API interaction logic.
- `src/providers`: React Context providers (NextAuth, Redux).
- `src/types`: TypeScript type definitions.
- `src/config`: Application configuration and constants.

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/ZoerMYa3)

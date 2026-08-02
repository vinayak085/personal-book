# LuminaBook — Personal Book Manager

An elegant, secure, and modern full-stack bookshelf and reading list cataloging tracker built using **Next.js 15 App Router** (React 19), **TypeScript**, **Tailwind CSS (v4)**, **MongoDB Atlas**, **Mongoose**, **JWT Authentication (via secure HttpOnly cookies)**, **Zod**, and **React Hook Form**.

This project contains a fully integrated architecture where all frontend views and backend API Route Handlers run inside a single Next.js codebase, allowing seamless local development and direct deployment to platforms like Vercel with zero external hosting dependencies.

---

## Features

- **Secure JWT Authentication**: Credentials verified and signed into an `HttpOnly` cookie. Secure from XSS token theft.
- **Protected Pages & Routes**: Built-in Next.js Middleware intercepts `/dashboard` and `/api/books` routes, routing unauthenticated traffic back to `/login`.
- **Book Catalog Tracking**: Create, view, update, and delete books. Track whether you **Want to Read**, are **Reading**, or have **Completed** each book.
- **Dynamic Genre Tags**: Add and remove keywords / tags dynamically inside a custom tag badge entry system.
- **Live Search & Filter Toolbar**: Search your library catalog by specific genre tags or filter by reading status instantly in real-time.
- **Dashboard Metrics Panel**: Live indicators displaying total book count, want to read list, current reading items, and finished milestones.
- **Premium Dark UI**: Built with slate/violet glows, custom glassmorphic panels, animated overlays, hover animations, scrollbar styles, and loading state skeletons.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack, React 19)
- **Styling**: Tailwind CSS (v4)
- **Database**: MongoDB Atlas
- **ORM / Driver**: Mongoose
- **Auth**: JWT Hashing (utilizing `jose` for Edge Runtime middleware compatibility) and `bcrypt` for password hashing
- **Validation**: Zod schema validation
- **Forms**: React Hook Form with `@hookform/resolvers`

---

## Folder Structure

```text
personal-book-manager/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── signup/route.ts   # User registration
│   │   │   ├── login/route.ts    # User login (sets HttpOnly cookie)
│   │   │   ├── logout/route.ts   # User logout (clears cookie)
│   │   │   └── me/route.ts       # Get logged-in user profile
│   │   └── books/
│   │       ├── route.ts          # GET (all books for user) & POST (create book)
│   │       └── [id]/route.ts     # PUT (edit book details) & DELETE (remove book)
│   ├── dashboard/
│   │   └── page.tsx              # Main interactive shelf dashboard
│   ├── login/
│   │   └── page.tsx              # Sign-in interface page
│   ├── signup/
│   │   └── page.tsx              # Sign-up account creation page
│   ├── globals.css               # Design system token setup, glows, transitions
│   ├── layout.tsx                # Root layout with SEO and metadata
│   └── page.tsx                  # Home welcome landing page
├── components/
│   ├── Navbar.tsx                # Global top navbar with logout logic
│   ├── StatsGrid.tsx             # Stats grid showing total, reading, completed counters
│   ├── BookCard.tsx              # Card displaying book info and quick-status selector
│   ├── BookModal.tsx             # Dialog popup for creating / editing book records
│   └── DeleteModal.tsx           # Confirm dialog popup for removing records
├── lib/
│   ├── db.ts                     # Cached Mongoose MongoDB connection pooling
│   ├── jwt.ts                    # Jose token sign & verify utilities (Edge & Node compatible)
│   └── validation.ts             # Zod input validation schemas (signup, login, book)
├── models/
│   ├── User.ts                   # Mongoose Schema definition for User profile
│   └── Book.ts                   # Mongoose Schema definition for Book record
├── middleware.ts                 # Next.js Middleware guarding dashboard & APIs
├── .env.example                  # Environment configuration template
└── package.json                  # Dependencies configuration
```

---

## Installation & Setup

### 1. Clone the project
Clone this workspace directory into your local folder.

### 2. Install dependencies
Run the following command in the project root:
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```
Open `.env` and fill in the values:
- `MONGODB_URI`: Your MongoDB connection URI. You can use a local connection URI (`mongodb://127.0.0.1:27017/personal-book-manager`) or a MongoDB Atlas string.
- `JWT_SECRET`: A secure long random string of characters (e.g. at least 32 characters long) used to encrypt and sign your user cookies.

---

## Run Locally

Start the Next.js local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to access the landing page.

To verify a production build locally:
```bash
npm run build
npm run start
```

---

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Registers a new user account, signs JWT, and returns an `HttpOnly` token cookie.
- `POST /api/auth/login` - Authenticates user credentials, signs JWT, and returns an `HttpOnly` token cookie.
- `POST /api/auth/logout` - Expires and clears the authentication token cookie.
- `GET /api/auth/me` - Validates the active session token and returns the current user profile.

### Book Management
- `GET /api/books` - Retrieves all books created by the authenticated user. Supports optional query filters: `?status=Reading` and/or `?tag=fiction`. Also returns dashboard counters.
- `POST /api/books` - Creates a new book associated with the authenticated user.
- `PUT /api/books/[id]` - Updates details (title, author, status, tags) of a specific book owned by the user.
- `DELETE /api/books/[id]` - Deletes a specific book owned by the user.

---



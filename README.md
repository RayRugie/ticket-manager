# Ticketa - Ticket Management Application

A robust ticket management web application built with React, TypeScript, and Supabase, designed to help teams manage support tickets efficiently with a beautiful, modern interface.

## 🚀 Features

### Core Functionality
- **Landing Page** with wavy SVG background, decorative circles, and Call-to-Action buttons
- **Authentication** (Login/Signup) with form validation and error handling
- **Dashboard** displaying summary statistics (Total, Open, Resolved tickets)
- **Ticket Management** with full CRUD operations (Create, Read, Update, Delete)
- **Protected Routes** ensuring only authenticated users can access the app
- **Responsive Design** optimized for mobile, tablet, and desktop devices

### Technical Features
- Session management using both Supabase and localStorage
- Real-time form validation with inline error messages
- Toast notifications for success and error feedback
- Status-based ticket categorization (open, in_progress, closed)
- Role-based access control
- Secure authentication flow

## 🛠️ Technologies & Libraries Used

### Core Framework
- **React 19.1.1** - UI library
- **TypeScript** - Type safety
- **Vite 7.1.7** - Build tool and development server

### Routing & State Management
- **React Router DOM 7.9.4** - Client-side routing

### Backend & Authentication
- **Supabase** - Backend-as-a-Service for authentication and database
- **localStorage** - Session persistence (key: `ticketapp_session`)

### UI/UX Libraries
- **React Toastify 11.0.5** - Toast notifications
- **Sass** - CSS preprocessing

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- A Supabase account and project

## 🚀 Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ticket-manager
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Supabase

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set Up Database Schema

In your Supabase project, create a `tickets` table with the following schema:

```sql
CREATE TABLE tickets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('open', 'in_progress', 'closed')),
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to see only their tickets
CREATE POLICY "Users can view their own tickets"
  ON tickets FOR SELECT
  USING (auth.uid()::text = email);

CREATE POLICY "Users can insert their own tickets"
  ON tickets FOR INSERT
  WITH CHECK (auth.uid()::text = email);

CREATE POLICY "Users can update their own tickets"
  ON tickets FOR UPDATE
  USING (auth.uid()::text = email);

CREATE POLICY "Users can delete their own tickets"
  ON tickets FOR DELETE
  USING (auth.uid()::text = email);
```

### 5. Run the Application

#### Development Mode
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

#### Production Build
```bash
npm run build
npm run preview
```

## 🎮 Usage Instructions

### Creating an Account
1. Navigate to the landing page
2. Click "Get Started" or "Sign Up"
3. Enter your email and password
4. Click "Sign Up"
5. You'll receive an email confirmation (if email confirmation is enabled in Supabase)

### Logging In
1. Click "Login" from the landing page or header
2. Enter your registered email and password
3. Click "Login"
4. You'll be redirected to the Dashboard

### Managing Tickets

#### Create a Ticket
1. Navigate to "Tickets" from the Dashboard
2. Fill in the ticket form:
   - **Title** (required): Brief description of the issue
   - **Description** (required): Detailed description
   - **Status** (required): Select from Open, In Progress, or Closed
3. Click "Create Ticket"

#### Edit a Ticket
1. Click the "✏️ Edit" button on any ticket card
2. Modify the fields as needed
3. Click "Save Changes"

#### Delete a Ticket
1. Click the "🗑️ Delete" button on any ticket card
2. Confirm the deletion in the popup dialog

### Viewing Dashboard Statistics
- The Dashboard displays three key metrics:
  - **Total Tickets**: All tickets created by you
  - **Open Tickets**: Tickets with "open" status
  - **Resolved Tickets**: Tickets with "closed" status

### Logging Out
1. Click the "Logout" button in the Dashboard sidebar
2. You'll be redirected to the Login page

## 🎨 UI Components & State Structure

### Components Overview

#### Pages
- **Landing.tsx** - Landing page with hero section and features
- **Login.tsx** - Login form page
- **Signup.tsx** - Registration form page
- **Dashboard.tsx** - Main dashboard with statistics
- **Tickets.tsx** - Ticket management page with CRUD operations

#### Reusable Components
- **ProtectedRoute.tsx** - Route guard for authentication
- **Hero.tsx** - Hero section with wavy background
- **Header.tsx** - Navigation header
- **Footer.tsx** - Footer component
- **Features.tsx** - Feature cards section
- **AuthForm.tsx** - Reusable authentication form
- **TicketForm.tsx** - Ticket creation/editing form
- **TicketCard.tsx** - Individual ticket display card

### State Management

#### Authentication State
- Managed through Supabase Auth
- Session persisted in localStorage (key: `ticketapp_session`)
- Global authentication check using `supaAuth` utility

#### Ticket State
- Local component state in `Tickets.tsx`
- Fetch operation via Supabase real-time queries
- Real-time updates on create, update, and delete

#### Route Protection
- Protected routes: `/dashboard` and `/tickets`
- Unauthenticated users redirected to `/login`
- Session validation on route access

## ♿ Accessibility Features

### Semantic HTML
- Proper use of heading hierarchy (h1, h2, h3)
- Semantic landmarks (header, footer, main, nav)
- Descriptive button labels and alt text

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus indicators on form inputs and buttons
- Logical tab order throughout the application

### Screen Reader Support
- ARIA labels for icon-only buttons
- Descriptive error messages
- Status announcements for dynamic content

### Visual Design
- High contrast color schemes for text readability
- Minimum touch target sizes (44x44px for mobile)
- Clear visual feedback for interactive elements

## 🐛 Known Issues

1. **Email Confirmation**: Supabase email confirmation must be disabled for immediate signup/login (or users must confirm email before login)
2. **Offline Mode**: Application requires active internet connection for Supabase operations
3. **Browser Compatibility**: Optimized for modern browsers (Chrome, Firefox, Safari, Edge)

## 🔐 Security Considerations

### Authentication
- Passwords are hashed by Supabase (bcrypt)
- Session tokens stored securely in localStorage
- Protected routes prevent unauthorized access

### Data Protection
- Row Level Security (RLS) enabled on Supabase tables
- Users can only access their own tickets
- SQL injection prevention via parameterized queries

### Best Practices
- Environment variables for sensitive credentials
- HTTPS enforced in production
- Session timeout on inactivity (can be implemented)

## 📝 Test User Credentials

For testing purposes, you can use the following:

```
Email: demo@example.com
Password: DemoPassword123!
```

**Note**: You must create this user through the Signup page before using it.

## 🗂️ Project Structure

```
ticket-manager/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── wave.svg
│   ├── components/
│   │   ├── AuthForm.tsx
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── TicketCard.tsx
│   │   └── TicketForm.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Landing.tsx
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   └── Tickets.tsx
│   ├── styles/
│   │   ├── auth.scss
│   │   ├── dashboard.scss
│   │   ├── landing.scss
│   │   ├── TicketCard.scss
│   │   ├── TicketForm.scss
│   │   └── Tickets.scss
│   ├── utils/
│   │   ├── auth.ts
│   │   └── supabaseClient.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env (create this file)
├── package.json
├── tsconfig.json
└── README.md
```

## 📄 License

This project is part of the HNG Internship Program - Task 2.

## 👥 Contributors

Built with ❤️ for HNG Internship

---

**Built with React, TypeScript, and Supabase**
# PopX React Application

A responsive React.js frontend application for user authentication and profile management, built closely following provided design mockups.

## Features

- **Welcome Landing Page**: Entry point for the application.
- **User Authentication**:
  - **Login**: Email and password authentication with floating label inputs.
  - **Register**: Comprehensive registration form with agency selection.
- **Account Settings**: User profile view with avatar, badges, and bio.
- **Responsive Design**: Mobile-first architecture (375x812 viewport optimization) that works on all devices.
- **Custom Components**: Reusable specialized components for Inputs, Buttons, and Radio groups.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: Vanilla CSS with CSS Variables (Rubik font family)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd popx-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable UI components
│   ├── Button/
│   ├── Input/
│   └── RadioButton/
├── pages/           # Application route pages
│   ├── AccountSettings.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Welcome.jsx
├── App.jsx          # Main App component with Routing
└── main.jsx         # Entry point
```

## Design Specifications

The application follows strict design guidelines:
- **Font**: Rubik
- **Primary Color**: Purple (`#6C2BD9`)
- **Background**: Light Gray (`#F7F8F9`)

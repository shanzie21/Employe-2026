# Employee Management System

A modern, feature-rich employee management application built with React and Vite. Manage employee information, profiles, and administrative settings with an intuitive user interface.

## Features

- 👥 **Employee Directory** - View and search through all employees
- 📝 **Employee Management** - Create, update, and manage employee records
- 👤 **Profile Management** - View and edit user profiles
- 🔐 **Authentication** - Secure login system
- 🛡️ **Admin Controls** - Administrative features and settings
- 📦 **Archive System** - Archive and manage inactive employees
- 🎨 **Theme Support** - Dark/light theme toggle
- 📱 **Responsive Design** - Works seamlessly on all devices

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Context API** - State management
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/shanzie21/Employe-2026.git
cd Employe-2026
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/       # React components
│   ├── AdminModal.jsx
│   ├── ArchiveModal.jsx
│   ├── AuthPage.jsx
│   ├── Dashboard.jsx
│   ├── Directory.jsx
│   ├── EmployeeCard.jsx
│   ├── EmployeeDetailDrawer.jsx
│   ├── EmployeeModal.jsx
│   ├── ProfilePage.jsx
│   ├── SettingsPage.jsx
│   └── Sidebar.jsx
├── context/          # Context providers
│   ├── AuthContext.jsx
│   ├── EmployeeContext.jsx
│   └── ThemeContext.jsx
├── assets/           # Static assets
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

## Context Providers

- **AuthContext** - Manages authentication state and user sessions
- **EmployeeContext** - Manages employee data and operations
- **ThemeContext** - Manages application theme (light/dark mode)

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## License

This project is open source and available under the MIT License.

## Author

- **shanzie21** - Initial work and development

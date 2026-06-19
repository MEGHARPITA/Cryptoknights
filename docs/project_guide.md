# Project Guide & Directory Architecture

This document describes the structure of the CryptoKnights repository, the role of each module, and coding guidelines for team members implementing the logic files.

---

## 📂 Repository Structure

The project is structured into two primary components: `backend` (Python/Flask MVC) and `frontend` (React/Vite layout style).

```
/cryptoknights
│
├── backend/                       # Python/Flask Backend API
│   ├── app/                       # Application Core
│   │   ├── controllers/           # HTTP Request Controllers
│   │   │   ├── auth_controller.py # Auth request handler
│   │   │   ├── sharing_controller.py # Secret sharing requests
│   │   │   └── logs_controller.py # Audit log requests
│   │   │
│   │   ├── services/              # Core Business Logic Services
│   │   │   ├── auth_service.py    # Registration, login, password checks, decorators
│   │   │   ├── sharing_service.py # Galois Field matrix SSS algorithms & AES/SHA crypto
│   │   │   └── logs_service.py    # Log database inserts & retrieval
│   │   │
│   │   ├── routes/                # API Endpoints (Routing Map)
│   │   │   ├── auth_routes.py     # Auth endpoint mapping
│   │   │   ├── sharing_routes.py  # Image sharing endpoint mapping
│   │   │   └── logs_routes.py     # Audit logging endpoint mapping
│   │   │
│   │   ├── models/                # Database Model Layer
│   │   │   └── database.py        # PyMongo client & index setups
│   │   │
│   │   └── __init__.py            # Flask app factory initialization
│   │
│   ├── tests/                     # Unit & integration tests
│   │   └── test_algorithms.py     # Verification tests for math & crypto
│   │
│   ├── .env.example               # Template for environment configs
│   ├── config.py                  # Environment config parsing
│   ├── server.py                  # Launch runner (Server start)
│   └── requirements.txt           # Python dependency list
│
├── frontend/                      # React / Vite SPA Frontend
│   ├── src/                       # Source files
│   │   ├── services/              # API Connection Client Services
│   │   │   └── api.js             # Custom Axios instance with interceptors
│   │   │
│   │   ├── router/                # Routes & Security Configuration
│   │   │   ├── guards.jsx         # ProtectedRoute / GuestRoute guards
│   │   │   └── index.jsx          # Route definitions list
│   │   │
│   │   ├── layouts/               # UI Wrappers & Layout Components
│   │   │   ├── AuthLayout.jsx     # Glow background wrapper for sign-in screens
│   │   │   ├── CreatorLayout.jsx  # Creator Header and Footer navigation wrapper
│   │   │   └── ReceiverLayout.jsx # Receiver Header and Footer wrapper
│   │   │
│   │   ├── pages/                 # Pure Page Views (rendered within outlets)
│   │   │   ├── Login.jsx          # Login form view
│   │   │   ├── Register.jsx       # Registration form view
│   │   │   ├── CreatorDashboard.jsx  # Creator control interface
│   │   │   ├── ReceiverDashboard.jsx # Receiver task list & submissions
│   │   │   └── AdminLogs.jsx      # Audit logging dashboard
│   │   │
│   │   ├── components/            # Shared, reusable UI widgets
│   │   ├── features/              # Feature-specific components
│   │   ├── store/                 # Global state/store configurations
│   │   ├── styles/                # Styles sheets
│   │   │   └── index.css          # Tailwind CSS global styles
│   │   │
│   │   ├── App.jsx                # Main entry routing provider
│   │   └── main.jsx               # React DOM rendering entry-point
│   │
│   ├── .env.example               # Template for client API configs
│   ├── tailwind.config.js         # Tailwind configuration
│   ├── postcss.config.js          # PostCSS configuration
│   ├── vite.config.js             # Vite configuration
│   └── package.json               # Node dependencies & npm scripts
│
└── docs/                          # Detailed architecture documentation
    ├── setup.md                   # Environment setup instructions
    ├── project_guide.md           # Repository overview (this file)
    ├── system_flow.md             # End-to-end operation walkthrough
    └── testing.md                 # Test descriptions and commands
```

---

## 🛠️ Design Patterns

### 1. MVC Architecture (Backend)
- **Routes**: Declare the API url structures and map incoming HTTP verbs to specific controller functions. Keep mapping files thin.
- **Controllers**: Handle HTTP-specific details (headers, query parameters, multipart form uploads, JSON parses). They validate request payloads and execute service actions, returning formatted JSON and suitable status codes.
- **Services**: Carry out pure business logic, database queries, and mathematical matrix calculations. They remain independent of raw request/response objects to make them unit-testable.
- **Models**: Manage direct connections, configurations, and indexing bounds.

### 2. Frontend Layout & Guard Pattern
- **Layout Shells**: Keep general page elements (headers, footers, visual theme wrappers) separated from pure view states using React Router `<Outlet />`.
- **Router Guards**: Reusable wrapper components intercept transitions and enforce access control limits dynamically before rendering views.
- **Lazy Loading**: Route pages are imported dynamically using React `lazy` and `Suspense` fallback rendering to speed up initial bundle delivery.

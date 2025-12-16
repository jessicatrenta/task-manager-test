# 📝 Task Manager Pro

A modern task management application built with TypeScript, Express, and React.

## 🎯 Features

- ✅ Create, read, update, and delete tasks
- 👥 User assignment and collaboration
- 🏷️ Priority levels (Low, Medium, High, Critical)
- 📊 Project/Workspace organization
- 🔔 Real-time notifications via WebSocket
- 🔐 JWT authentication
- 📅 Due date tracking
- 🔍 Advanced filtering and search

## 🏗️ Architecture

```
task-manager-test/
├── backend/          # Express + TypeScript API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── utils/
│   └── package.json
├── frontend/         # React + TypeScript UI
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   └── package.json
└── shared/          # Shared types and utilities
    └── types/
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/task-manager-test.git
cd task-manager-test

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Configuration

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/taskmanager
JWT_SECRET=your-secret-key
PORT=3001
NODE_ENV=development
```

### Running the Application

```bash
# Start backend (from backend directory)
npm run dev

# Start frontend (from frontend directory)
npm start
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 📦 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **WebSocket**: Socket.io
- **Validation**: Zod

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **UI Library**: Material-UI
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **WebSocket**: Socket.io-client

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 👥 Authors

- Development Team

## 🐛 Known Issues

See the [Issues](https://github.com/yourusername/task-manager-test/issues) page for a list of known issues and feature requests.

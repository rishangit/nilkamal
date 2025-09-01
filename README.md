# Nilkamal Furniture Management System

A full-stack furniture management system built with React (Frontend) and Node.js + SQLite (Backend).

## 🚀 Quick Start

### Option 1: Using Batch File (Windows)
```bash
# Double-click the batch file or run:
start-both.bat
```

### Option 2: Using npm scripts
```bash
# Install all dependencies first
npm run install:all

# Start both servers in development mode (Windows)
npm run dev:both

# Or start backend only
npm run dev

# Or start frontend only
npm run frontend:dev
```

### Option 3: Manual Start
```bash
# Terminal 1 - Start Backend
cd backend
npm run dev

# Terminal 2 - Start Frontend
cd forntend_new
npm run dev
```

## 📁 Project Structure

```
nilkamal/
├── backend/                 # Node.js + SQLite Backend
│   ├── config/             # Database configuration
│   ├── middleware/         # Authentication & validation
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   └── package.json
├── forntend_new/           # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   └── store/          # Redux store
│   └── package.json
├── start-both.bat          # Windows batch file to start both servers
└── package.json            # Root package.json
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 🔐 Default Admin Credentials

- **Email**: admin@nilkamal.com
- **Password**: admin123

## 📋 Available Scripts

### Root Level
- `npm run dev:both` - Start both servers in development mode (Windows)
- `npm run dev` - Start backend only in development mode
- `npm start` - Start backend only in production mode
- `npm run install:all` - Install dependencies for all projects
- `npm run build` - Build the frontend for production

### Backend Only
- `npm run backend:dev` - Start backend in development mode
- `npm run backend` - Start backend in production mode

### Frontend Only
- `npm run frontend:dev` - Start frontend in development mode
- `npm run frontend` - Start frontend in development mode

## 🛠️ Development

### Backend Features
- ✅ JWT Authentication
- ✅ User Management (Admin/User roles)
- ✅ Product Management with inventory
- ✅ Order Management
- ✅ SQLite Database
- ✅ Input Validation
- ✅ CORS enabled
- ✅ Security middleware

### Frontend Features
- ✅ React 18 with TypeScript
- ✅ Material-UI components
- ✅ Redux Toolkit for state management
- ✅ React Router for navigation
- ✅ Form validation with React Hook Form
- ✅ Responsive design
- ✅ Tailwind CSS

## 🔧 Environment Variables

### Backend (.env file in backend folder)
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
DB_PATH=./database.sqlite
CORS_ORIGIN=http://localhost:3000
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🚀 Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure proper CORS origins
4. Consider using PostgreSQL for production

### Frontend
1. Run `npm run build`
2. Serve the `dist` folder
3. Update API endpoints to production URLs

## 📝 Troubleshooting

### Common Issues

1. **Port already in use**
   - Backend: Change PORT in config.env
   - Frontend: Vite will automatically find an available port

2. **Database issues**
   - Delete `backend/database.sqlite` and restart
   - Database will be recreated with sample data

3. **CORS errors**
   - Ensure CORS_ORIGIN in backend config.env matches frontend URL

4. **Module not found errors**
   - Run `npm run install:all` to install all dependencies

## 📄 License

MIT License

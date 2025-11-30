# Employee Attendance System

A full-stack web application for managing employee attendance with role-based dashboards and reporting features.

## 🏗️ Project Structure

```
sravani project/
├── backend/                 # Node.js/Express API
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── seed/              # Database seeding
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/              # React + Vite application
│   ├── src/
│   │   ├── api.js         # API client (axios)
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand state management
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Frontend dependencies
├── .gitignore            # Git ignore rules
└── package.json          # Root monorepo config
```

## 📋 Features

- **User Authentication** - Login and registration with JWT
- **Role-Based Access Control** - Employee and Manager roles
- **Attendance Management** - Mark, view, and manage attendance records
- **Dashboard** - Employee and Manager dashboards
- **Reports** - Generate attendance reports
- **User Profile** - View and manage user profile
- **History** - Track personal attendance history

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Navigation
- **Axios** - HTTP client
- **Zustand** - State management
- **Tailwind CSS** - Styling (optional)

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB installed and running
- Git

### Backend Setup

```bash
cd backend
npm install

# Create .env file
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_secret_key" > .env

# Seed database (optional)
npm run seed

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install

# Start development server
npm run dev
```

## 🚀 Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Access the application at: **http://localhost:5173**

## 📝 Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance/user/:userId` - Get user attendance

### Dashboard
- `GET /api/dashboard/employee` - Employee dashboard data
- `GET /api/dashboard/manager` - Manager dashboard data

### User
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

## 🔄 Workflow

1. User registers or logs in
2. JWT token is stored in browser
3. All API requests include the token
4. Based on role, user sees appropriate dashboard
5. Employees can mark attendance and view history
6. Managers can view all records and generate reports

## 📁 File Structure Details

### Backend Controllers
- **authController.js** - User registration and login logic
- **attendanceController.js** - Attendance operations
- **dashboardController.js** - Dashboard data generation

### Frontend Pages
- **LoginPage.jsx** - Authentication page
- **EmployeeDashboard.jsx** - Employee view
- **ManagerDashboard.jsx** - Manager view
- **MarkAttendance.jsx** - Attendance marking
- **MyHistory.jsx** - Personal attendance history
- **AllAttendancePage.jsx** - View all records
- **ReportsPage.jsx** - Generate reports
- **Profile.jsx** - User profile page

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify credentials if using authentication

### Frontend Port Already in Use
```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3000
```

### CORS Issues
- Check backend CORS configuration
- Ensure frontend URL is whitelisted

## 🤝 Contributing

1. Create a new branch
2. Make your changes
3. Commit and push
4. Create a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👥 Author

Created by Sravani

## 📞 Support

For issues or questions, please open an issue in the GitHub repository.

---

**Happy Coding! 🚀**

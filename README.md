# 🚀 AI Task Management Tool

[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-green.svg)](https://mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A modern, secure, and scalable task management application built with the MERN stack, featuring AI integration capabilities and enterprise-grade security.

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based auth with bcrypt password hashing
- 📝 **Task Management** - Create, read, update, delete tasks with status tracking
- 🛡️ **Enterprise Security** - CORS protection, rate limiting, input validation
- 🎨 **Modern UI** - Clean React interface with responsive design
- 🔄 **Real-time Updates** - Socket.io ready for live collaboration
- 🤖 **AI Ready** - OpenAI integration prepared for intelligent task suggestions
- 📧 **Email Notifications** - Nodemailer integration for task reminders

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │────│   Express API   │────│   MongoDB       │
│   (Port 3000)   │    │   (Port 5000)   │    │   Database      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** v16 or higher
- **MongoDB** (local installation or Atlas cloud)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ADCarthan88/AI-task-management-tool.git
   cd AI-task-management-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

3. **Environment Setup**
   ```bash
   # Copy and configure environment variables
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ai-task-manager
   JWT_SECRET=your-super-secure-jwt-secret-key
   PORT=5000
   CLIENT_URL=http://localhost:3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas connection string
   ```

5. **Verify Configuration**
   ```bash
   npm run test-config
   ```

6. **Launch Application**
   ```bash
   npm run dev
   ```

🎉 **Access your application:**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📁 Project Structure

```
ai-task-manager/
├── 📁 client/                 # React frontend
│   ├── 📁 public/
│   ├── 📁 src/
│   │   ├── App.js            # Main React component
│   │   └── index.js          # React entry point
│   └── package.json
├── 📁 server/                 # Express backend
│   ├── 📁 middleware/        # Authentication middleware
│   ├── 📁 models/            # MongoDB schemas
│   │   ├── User.js           # User model
│   │   └── Task.js           # Task model
│   ├── 📁 routes/            # API endpoints
│   │   ├── auth.js           # Authentication routes
│   │   └── tasks.js          # Task management routes
│   ├── 📁 utils/             # Utility functions
│   └── index.js              # Server entry point
├── .env                      # Environment variables
├── package.json              # Root dependencies
└── README.md                 # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🛡️ Security Features

- ✅ **JWT Authentication** with 24-hour expiration
- ✅ **Password Hashing** using bcrypt (12 rounds)
- ✅ **Input Validation** and sanitization
- ✅ **CORS Protection** with origin restrictions
- ✅ **Rate Limiting** (100 requests per 15 minutes)
- ✅ **Helmet Security Headers**
- ✅ **MongoDB Injection Prevention**
- ✅ **Environment Variable Validation**

## 🧪 Testing

```bash
# Test server configuration
npm run test-config

# Run all tests (when implemented)
npm test
```

## 🚀 Deployment

### Production Build

```bash
# Build React client
npm run build

# Start production server
npm start
```

### Environment Variables (Production)

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-task-manager
JWT_SECRET=your-production-jwt-secret-minimum-32-characters
PORT=5000
CLIENT_URL=https://yourdomain.com
NODE_ENV=production
```

### Docker Deployment (Optional)

```dockerfile
# Dockerfile example
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Roadmap

- [ ] AI-powered task suggestions using OpenAI
- [ ] Real-time collaboration with Socket.io
- [ ] Email notifications for task deadlines
- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] Calendar integration
- [ ] File attachments

## 🐛 Known Issues

- MongoDB connection requires local installation or Atlas setup
- Client package vulnerabilities are from React Scripts (development only)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Adam Carthan**
- GitHub: [@ADCarthan88](https://github.com/ADCarthan88)
- LinkedIn: [Connect with me](https://linkedin.com/in/your-profile)

## 🙏 Acknowledgments

- Built with the MERN stack
- Security best practices implemented
- Modern development workflow
- Enterprise-grade architecture

---

⭐ **Star this repository if you find it helpful!**

📧 **Questions?** Open an issue or reach out directly.
# 💬 Team Chat Application

<div align="center">

![Team Chat Banner](https://img.shields.io/badge/Team_Chat-Real--time_Messaging-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

A modern, real-time team collaboration platform inspired by Slack. Connect with your team, create channels, and chat instantly with WebSocket-powered messaging.

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [API Documentation](#-api-documentation) • [Contributing](#-contributing)

</div>

---

## 🌟 Features

### 🔐 **Secure Authentication**
- User registration with email validation
- JWT-based authentication with access & refresh tokens
- Secure password hashing with bcrypt
- HTTP-only cookie storage for refresh tokens
- Protected API routes with middleware

### 💬 **Real-time Messaging**
- Instant message delivery powered by Socket.IO
- Live updates across multiple devices and tabs
- Message persistence in MongoDB
- Channel-based message organization
- Message history loading

### 📡 **Channel Management**
- Create public channels
- Join and leave channels dynamically
- Real-time channel list updates
- Channel-specific messaging rooms
- Unlimited channel support

### 👥 **User Presence** *(Coming Soon)*
- Online/offline status indicators
- Active users list per channel
- Typing indicators
- Last seen timestamps

---

## 🎯 Demo

> **Live Demo:** [Coming Soon]

### Screenshots

| Login Screen | Channel List | Real-time Chat |
|-------------|--------------|----------------|
| *Authentication* | *Channel Navigation* | *Instant Messaging* |

---

## 🚀 Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### Frontend
- **Framework:** React 18 with Vite
- **HTTP Client:** Axios
- **Real-time:** Socket.IO Client
- **Routing:** React Router v6
- **Styling:** CSS3 / Tailwind *(optional)*
- **State Management:** React Context API

</td>
<td valign="top" width="50%">

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Real-time:** Socket.IO
- **Authentication:** JWT (jsonwebtoken)
- **Security:** bcryptjs, cookie-parser, cors

</td>
</tr>
</table>

---

## 📂 Project Structure

```
team-chat-app/
├── backend/
│   ├── config/
│   │   └── jwt.js              # JWT token generation
│   ├── controllers/
│   │   ├── authController.js   # Auth logic (signup, login)
│   │   ├── channelController.js
│   │   └── messageController.js
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification
│   ├── models/
│   │   ├── User.js
│   │   ├── Channel.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── channelRoutes.js
│   │   └── messageRoutes.js
│   ├── server.js               # Main server file
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChannelList.jsx
│   │   │   ├── MessageList.jsx
│   │   │   └── MessageInput.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Chat.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── socket.js           # Socket.IO configuration
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                    # Frontend environment variables
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🛠 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager
- **Git** - [Download](https://git-scm.com/)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/team-chat-app.git
cd team-chat-app
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Install additional packages (if not in package.json)
npm install express mongoose socket.io jsonwebtoken bcryptjs dotenv cors cookie-parser
```

**Create `.env` file in backend directory:**

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb://127.0.0.1:27017/team_chat

# JWT Secrets (Use strong, random strings in production)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
REFRESH_TOKEN_SECRET=your_super_secret_refresh_token_key_change_this

# CORS Origin (Frontend URL)
FRONTEND_URL=http://localhost:5173
```

**Start MongoDB:**

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

**Run the backend server:**

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend will run on `http://localhost:4000`

### 3️⃣ Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Install additional packages (if not in package.json)
npm install axios socket.io-client react-router-dom
```

**Create `.env` file in frontend directory:**

```env
VITE_API_URL=http://localhost:4000
VITE_SOCKET_URL=http://localhost:4000
```

**Run the frontend:**

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### 4️⃣ Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:4000

---

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port number | `4000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/team_chat` |
| `JWT_SECRET` | Secret for access tokens | `your_jwt_secret_key` |
| `REFRESH_TOKEN_SECRET` | Secret for refresh tokens | `your_refresh_secret_key` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

#### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:4000` |
| `VITE_SOCKET_URL` | Socket.IO server URL | `http://localhost:4000` |

---

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Channel Endpoints

#### Get All Channels
```http
GET /api/channels
Authorization: Bearer {accessToken}
```

#### Create Channel
```http
POST /api/channels
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "general",
  "description": "General discussion"
}
```

### Message Endpoints

#### Get Channel Messages
```http
GET /api/messages/:channelId
Authorization: Bearer {accessToken}
```

#### Send Message *(Via Socket.IO)*
```javascript
socket.emit('sendMessage', {
  channelId: '507f1f77bcf86cd799439011',
  content: 'Hello, team!'
});
```

---

## 🧪 Testing with Postman

1. **Download Postman:** https://www.postman.com/downloads/
2. **Import Collection:** Use the API endpoints above
3. **Test Signup:**
   - Method: `POST`
   - URL: `http://localhost:4000/auth/signup`
   - Body (raw JSON):
     ```json
     {
       "username": "testuser",
       "email": "test@example.com",
       "password": "Test123456"
     }
     ```
4. **Test Login:** Use the same credentials with `/auth/login`
5. **Copy Access Token** from response
6. **Test Protected Routes:** Add `Authorization: Bearer {token}` header

---

## 🚢 Deployment

### Backend Deployment (Railway/Render)

1. **Create account** on [Railway](https://railway.app/) or [Render](https://render.com/)
2. **Connect GitHub repository**
3. **Set environment variables:**
   - `MONGO_URI` (use MongoDB Atlas for production)
   - `JWT_SECRET`
   - `REFRESH_TOKEN_SECRET`
   - `FRONTEND_URL` (your deployed frontend URL)
4. **Deploy** and note your backend URL

### Frontend Deployment (Vercel)

1. **Create account** on [Vercel](https://vercel.com/)
2. **Import Git repository**
3. **Configure build settings:**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Set environment variables:**
   - `VITE_API_URL` (your deployed backend URL)
   - `VITE_SOCKET_URL` (your deployed backend URL)
5. **Deploy**

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/AmazingFeature`
3. **Commit your changes:** `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch:** `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/JayantDethe26)
- LinkedIn: [Your LinkedIn](www.linkedin.com/in/jayant-dethe-728a0726a)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Inspired by [Slack](https://slack.com/)
- Socket.IO documentation and community
- MongoDB and Mongoose teams
- React and Vite communities

---

<div align="center">

**Made with ❤️ by Your Team**

⭐ Star this repo if you find it helpful!

</div>
create the projects vite tool npm create vite@latest client

install the dependencies such as bootstrap and react-router-dom
npm install bootstrap react-router-dom

mentain the components in 'components' folder under 'src'

# Smart Study Planner 📚

## Project Overview

Smart Study Planner is a MERN Stack web application designed to help students organize their study schedules, manage study sessions, set reminders, and track their daily learning activities.

The application allows users to create an account, log in securely, and manage their personal study sessions. Each user can access only their own study session details through JWT-based authentication.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Bootstrap
- React Router DOM
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- dotenv

### Development Tools
- Visual Studio Code
- Postman
- MongoDB Compass
- Git & GitHub

## Features

- User Registration
- User Login
- Secure Password Hashing
- JWT-based Authentication
- Add New Study Sessions
- View All Study Sessions
- View Individual Study Sessions
- Update Study Session Details
- Delete Study Sessions
- Mark Study Sessions as Completed
- Set Study Reminders
- Search Study Sessions by User Email
- User-specific Data Access
- Protected API Routes

## Project Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── RegisterComponent.jsx
│   │   │   ├── LoginComponent.jsx
│   │   │   ├── AddSessionComponent.jsx
│   │   │   ├── SessionListComponent.jsx
│   │   │   
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
|   |   └── UserContext.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── studysessionController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errMiddleware.js
│   │    
│   ├── models/
│   │   ├── userModel.js
│   │   └── StudySession.js
│   │   
│   ├── routes/
│   │   ├── loginRoutes.js
│   │   └── sessionRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Smart-Study-Planner
```

### 3. Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the server folder.

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/mytasks
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Start the backend server:

```bash
node server.js
```

Backend server runs at:

```text
http://localhost:3000
```

### 4. Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
```

Create the React application using Vite:

```bash
npm create vite@latest client
```

Install the required dependencies:

```bash
npm install
npm install bootstrap react-router-dom
```

Start the frontend development server:

```bash
npm run dev
```

Frontend application runs at:

```text
http://localhost:5173
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Study Session APIs

All study session APIs require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Create a new study session |
| GET | `/api/sessions` | Get all study sessions |
| GET | `/api/sessions/:id` | Get a single study session |
| GET | `/api/sessions/by-email?email=user@example.com` | Get sessions by email |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

## Authorization

The application uses JSON Web Token (JWT) authentication to protect study session APIs.

For every protected API request, the frontend sends the token through the Authorization header.

```text
Authorization: Bearer YOUR_TOKEN
```

The backend authentication middleware verifies the token and identifies the logged-in user.

## Database Models

### User Model

Stores user account information.

- Name
- Email
- Password (Hashed)

### Study Session Model

Stores individual study session information.

- Subject
- Topic
- Study Date
- Duration (in minutes)
- Reminder Time
- Status (Pending / Completed)
- User ID

## Application Workflow

1. A new user registers using their name, email, and password.
2. The password is hashed using bcryptjs before storing it in MongoDB.
3. The registered user logs in using their email and password.
4. The backend verifies the login credentials.
5. A JWT token is generated after successful login.
6. The frontend sends the token when accessing protected APIs.
7. Users can add, view, update, and delete their study sessions.
8. Users can mark their study sessions as completed.
9. Each user can access and manage only their own study sessions.

## Security Features

- Password hashing using bcryptjs.
- JWT-based user authentication.
- Protected API routes using authentication middleware.
- User-specific study session access.
- Environment variables for sensitive configuration.
- Input validation for study session details.

## Future Enhancements

- AI-based Study Recommendations.
- Automatic Study Schedule Generation.
- Daily and Weekly Progress Reports.
- Automated Reminder Notifications.
- Study Performance Analytics.
- Study Progress Dashboard.

## Conclusion

Smart Study Planner provides a simple and organized way for students to manage their daily study activities. By using the MERN Stack, JWT authentication, and MongoDB, the application offers a secure and user-friendly platform for managing personal study schedules.


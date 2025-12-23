# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14+)
- ✅ MongoDB installed and running locally, OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Windows PowerShell:
Copy-Item .env.example .env

# Linux/Mac:
cp .env.example .env

# Edit .env file and update:
# - MONGODB_URI (if using local MongoDB, keep default)
# - JWT_SECRET (generate a random string)
# - ENCRYPTION_KEY (must be exactly 32 characters)

# Start MongoDB (if running locally)
# Windows: mongod
# Mac/Linux: sudo systemctl start mongod

# Start backend server
npm run dev
```

### 2. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm start
```

### 3. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Testing

### Run Backend Tests

```bash
cd backend
npm test
```

## Troubleshooting

### MongoDB Connection Issues

If you see MongoDB connection errors:
1. Ensure MongoDB is running: `mongod --version`
2. Check MongoDB URI in `.env` file
3. For MongoDB Atlas: Update `MONGODB_URI` with your connection string

### Port Already in Use

If port 5000 or 3000 is already in use:
1. Backend: Change `PORT` in `.env` file
2. Frontend: Set `PORT=3001` in environment or use `PORT=3001 npm start`

### Module Not Found Errors

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Environment Variables

### Backend (.env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/secure_user_profile
JWT_SECRET=your_super_secret_jwt_key_change_in_production
ENCRYPTION_KEY=your_32_character_encryption_key_here
NODE_ENV=development
```

**Important**: 
- `ENCRYPTION_KEY` must be exactly 32 characters
- `JWT_SECRET` should be a strong random string
- Never commit `.env` file to version control

## First User Registration

1. Navigate to http://localhost:3000
2. Click "Register here"
3. Fill in the registration form
4. After successful registration, you'll be redirected to the dashboard
5. Your Aadhaar/ID number will be displayed (decrypted from database)


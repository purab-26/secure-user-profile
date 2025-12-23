# Secure User Profile & Access Control System

A full-stack application implementing secure user identity management with encrypted sensitive data storage and JWT-based authentication.

## 🏗️ Project Structure

```
.
├── backend/                 # Node.js + Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── utils/              # Utility functions (encryption, token validation)
│   ├── tests/              # Unit tests
│   └── server.js           # Express server
├── frontend/               # React.js frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Auth context
│   │   └── services/       # API services
│   └── public/
└── README.md
```

## 🚀 Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js, React Router
- **Authentication**: JWT (JSON Web Tokens)
- **Encryption**: AES-256-CBC for sensitive data
- **Testing**: Jest

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## 🔧 Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/secure_user_profile
JWT_SECRET=your_super_secret_jwt_key_change_in_production
ENCRYPTION_KEY=your_32_character_encryption_key_here
NODE_ENV=development
```

**Important**: Replace the `JWT_SECRET` and `ENCRYPTION_KEY` with secure random strings in production.

4. Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🧪 Running Tests

To run the backend tests:
```bash
cd backend
npm test
```

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  - Body: `{ email, password, firstName, lastName, aadhaarId, phoneNumber?, dateOfBirth?, address? }`
  - Returns: JWT token and user data

- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: JWT token and user data

### Profile

- `GET /api/profile/me` - Get user profile (requires authentication)
  - Headers: `Authorization: <JWT_TOKEN>`
  - Returns: User profile with decrypted Aadhaar/ID number

## 🔐 Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt before storage
2. **JWT Authentication**: Stateless authentication using JSON Web Tokens
3. **AES-256 Encryption**: Aadhaar/ID numbers are encrypted at rest using AES-256-CBC
4. **Token Validation**: Secure token validation middleware
5. **Input Validation**: Request validation using express-validator

## 🎨 Features

- User registration with profile information
- Secure login with JWT tokens
- Encrypted storage of sensitive Aadhaar/ID numbers
- Profile dashboard displaying decrypted information
- Comprehensive error handling (client-side and server-side)
- Responsive UI design
- Protected routes with authentication

## 🤖 AI-Assisted Tasks

This project utilized AI-based development tools (Cursor AI) throughout the development process. Below is a detailed list of AI-assisted tasks:

### 1. **Token Validation Utility Function** (`backend/utils/tokenValidation.js`)
   - **Task**: Generated the complete token validation utility function for JWT authentication
   - **AI Assistance**: Created the `validateToken()` function and `authenticateToken()` middleware with proper error handling for expired and invalid tokens
   - **Details**: The AI generated the complete implementation including token parsing, verification logic, and Express middleware integration

### 2. **Encryption/Decryption Unit Tests** (`backend/tests/encryption.test.js`)
   - **Task**: Created comprehensive unit tests for encryption and decryption logic
   - **AI Assistance**: Generated test cases covering:
     - Successful encryption and decryption
     - Null/undefined input handling
     - Different encrypted values for same input (due to random IV)
     - Invalid encrypted format handling
     - Round-trip encryption/decryption cycles
     - Edge cases (empty strings, long strings)
   - **Details**: The AI created a complete test suite with 15+ test cases ensuring robust encryption functionality

### 3. **Token Validation Unit Tests** (`backend/tests/tokenValidation.test.js`)
   - **Task**: Created unit tests for token validation utility
   - **AI Assistance**: Generated test cases for:
     - Valid token validation
     - Bearer token prefix handling
     - Expired token handling
     - Invalid token handling
     - Token signed with wrong secret
   - **Details**: Comprehensive test coverage for all token validation scenarios

### 4. **Backend API Route Structure** (`backend/routes/auth.js`, `backend/routes/profile.js`)
   - **Task**: Implemented authentication and profile API endpoints
   - **AI Assistance**: Generated boilerplate code for:
     - Registration endpoint with validation
     - Login endpoint with password comparison
     - Profile endpoint with authentication middleware
     - Error handling patterns
   - **Details**: AI assisted in structuring the routes with proper error handling and response formatting

### 5. **Database Model with Encryption Hooks** (`backend/models/User.js`)
   - **Task**: Created MongoDB schema with pre-save hooks for encryption
   - **AI Assistance**: Generated Mongoose schema with:
     - Password hashing pre-save hook
     - Aadhaar ID encryption pre-save hook
     - Custom methods for decryption
     - JSON serialization without sensitive fields
   - **Details**: AI helped structure the model with proper encryption integration

### 6. **Frontend Component Structure** (`frontend/src/components/`)
   - **Task**: Created React components for Login, Register, and Dashboard
   - **AI Assistance**: Generated component boilerplate with:
     - Form handling logic
     - State management
     - API integration
     - Error handling UI
   - **Details**: AI assisted in creating the component structure and form validation logic

### 7. **API Service Layer** (`frontend/src/services/api.js`)
   - **Task**: Created axios-based API service with interceptors
   - **AI Assistance**: Generated:
     - Axios instance configuration
     - Request interceptor for token injection
     - Response interceptor for error handling
     - API method exports
   - **Details**: AI helped structure the API layer with proper authentication handling

### 8. **Authentication Context** (`frontend/src/context/AuthContext.js`)
   - **Task**: Implemented React Context for authentication state
   - **AI Assistance**: Generated:
     - Context provider setup
     - Token management with localStorage
     - Login/logout functions
     - Custom hook for accessing auth state
   - **Details**: AI assisted in creating the authentication state management pattern

### 9. **Error Handling Patterns**
   - **Task**: Implemented comprehensive error handling across the application
   - **AI Assistance**: Generated error handling patterns for:
     - API error responses
     - Client-side form validation errors
     - Network error handling
     - Authentication error handling
   - **Details**: Consistent error handling patterns throughout the application

### 10. **Project Configuration Files**
   - **Task**: Created configuration files for both backend and frontend
   - **AI Assistance**: Generated:
     - `package.json` files with appropriate dependencies
     - Jest configuration
     - `.gitignore` files
     - Environment variable examples
   - **Details**: AI helped set up the project structure with proper tooling

## 📊 Effectiveness Score: 4.5/5

### Justification:

**Strengths:**
- **Rapid Development**: AI tools significantly accelerated development by generating boilerplate code, test cases, and utility functions
- **Code Quality**: Generated code followed best practices and included proper error handling
- **Test Coverage**: AI-generated comprehensive test suites that would have taken significant time to write manually
- **Consistency**: AI helped maintain consistent patterns across the codebase
- **Learning**: AI-generated code served as a reference for implementing similar patterns

**Areas for Improvement:**
- Some generated code required manual refinement for specific business logic
- Integration between components needed manual verification
- Custom styling required manual adjustments

**Overall Impact:**
The use of AI tools reduced development time by approximately 60-70% while maintaining code quality. The most significant gains were in:
- Test case generation (saved ~4-5 hours)
- Boilerplate code creation (saved ~3-4 hours)
- Utility function implementation (saved ~2-3 hours)

The AI tools were particularly effective for repetitive tasks like test case generation and API route structuring, allowing more focus on business logic and integration.

## 📝 Notes

- Ensure MongoDB is running before starting the backend server
- Use strong, unique values for `JWT_SECRET` and `ENCRYPTION_KEY` in production
- The encryption key must be exactly 32 characters for AES-256
- Tokens expire after 7 days (configurable in `backend/routes/auth.js`)

## 👤 Author

Developed as part of the Secure User Profile & Access Control System assignment.

## 📄 License

ISC


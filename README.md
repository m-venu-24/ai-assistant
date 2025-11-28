# AI Voice Assistant Web App

A full-stack web application built with React, Node.js, and MongoDB that provides an AI voice assistant with user memory, notes, and secure local storage.

## Features

- **User Authentication**: Secure signup/login with JWT and device binding
- **AI Chat**: Text-based conversation with rule-based AI responses
- **Voice Input/Output**: Browser-based speech recognition and synthesis
- **Notes Management**: Create, edit, delete, and search notes with encryption
- **User Preferences**: Customize voice input/output settings
- **Smart Suggestions**: AI-driven suggestions based on user activity

## Tech Stack

- **Frontend**: React (Vite), Material-UI, Axios
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Authentication**: JWT, bcrypt
- **Security**: Helmet, rate limiting, encrypted notes

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGODB_URI=mongodb://localhost:27017/ai-voice-assistant
   JWT_SECRET=your_jwt_secret_key_here
   ENCRYPTION_KEY=your_encryption_key_here
   PORT=5000
   ```

4. Start MongoDB service (if running locally)

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the frontend directory:
   ```
   VITE_API_URL=http://localhost:5000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Open your browser and go to `http://localhost:5173`
2. Sign up for a new account or log in
3. Explore the dashboard with options to chat, manage notes, and update preferences
4. Use voice input for hands-free interaction (if supported by your browser)

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get user profile
- `PATCH /api/auth/me` - Update user preferences

### Notes
- `GET /api/notes` - Get all user notes
- `POST /api/notes` - Create a new note
- `PATCH /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/search` - Search notes

### Messages
- `GET /api/messages` - Get conversation history
- `POST /api/messages/assistant` - Send message to AI assistant
- `GET /api/messages/suggestions` - Get AI suggestions

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Device fingerprinting for session security
- Rate limiting on API endpoints
- Helmet for secure HTTP headers
- Encrypted sensitive notes

## Future Enhancements

- ML-powered AI responses
- Voice embeddings for personalized interactions
- Semantic search for notes
- Cloud storage integration
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the ISC License.

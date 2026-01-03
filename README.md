# Voice Translation App

A real-time voice translation application built with React, TypeScript, and Socket.io. This project was created as part of a full-stack engineering challenge.

## 📋 Overview

This application allows users to:
- Record voice input using the Web Speech API
- Translate spoken sentences in real-time via WebSocket connection
- Display translations instantly in the UI
- Support multiple target languages (Spanish, French, German)

## 🛠 Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **Radix UI** - Accessible UI components
- **Web Speech API** - Voice recognition
- **Socket.io Client** - Real-time communication
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.io** - WebSocket server
- **OpenAI/OpenRouter** - AI translation API
- **dotenv** - Environment variables
- **CORS** - Cross-origin resource sharing

## ✅ Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **OpenRouter API Key** (optional - falls back to mock translations)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd voice-translation
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```bash
OPENROUTER_API_KEY=your_api_key_here
PORT=3001
```

**Note:** If you don't have an OpenRouter API key, the app will use mock translations.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## 🎯 Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3001`

### Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📁 Project Structure

```
voice-translation/
├── backend/
│   ├── index.js              # Express + Socket.io server
│   ├── package.json          # Backend dependencies
│   └── .env                  # Environment variables (create this)
│
└── frontend/
    ├── src/
    │   ├── components/       # React components
    │   │   ├── ConnectionStatus.tsx
    │   │   ├── LanguageSelector.tsx
    │   │   ├── RecordButton.tsx
    │   │   ├── TranslationCard.tsx
    │   │   ├── TranslationList.tsx
    │   │   └── ui/          # Shadcn UI components
    │   ├── hooks/           # Custom React hooks
    │   │   ├── useSocket.ts
    │   │   └── useSpeechRecognition.ts
    │   ├── types/           # TypeScript types
    │   ├── App.tsx          # Main application component
    │   └── main.tsx         # Application entry point
    ├── package.json         # Frontend dependencies
    └── vite.config.ts       # Vite configuration
```

## 🎨 Features

### ✨ Implemented Features

1. **Voice Recording**
   - Uses Web Speech API (SpeechRecognition)
   - Real-time interim results
   - Visual feedback during recording

2. **Real-time Translation**
   - WebSocket connection using Socket.io
   - Instant translation delivery
   - Support for multiple languages

3. **User Interface**
   - Clean, modern design with Tailwind CSS
   - Connection status indicator
   - Language selector dropdown
   - Translation history list
   - Clear translations functionality

4. **Error Handling**
   - Browser compatibility checks
   - Connection status monitoring
   - Graceful fallback to mock translations

## 🔧 How It Works

1. **User Interface**: User selects target language and clicks record button
2. **Voice Capture**: Web Speech API captures user's voice and converts to text
3. **WebSocket Connection**: Text is sent to backend via Socket.io
4. **AI Translation**: Backend sends text to OpenRouter API (or uses mock data)
5. **Real-time Display**: Translated text is sent back and displayed instantly

### Architecture Flow

```
┌─────────────┐         ┌──────────────┐         ┌─────────────────┐
│   Browser   │         │   Backend    │         │   OpenRouter    │
│  (Frontend) │◄───────►│  (Socket.io) │◄───────►│      API        │
└─────────────┘         └──────────────┘         └─────────────────┘
      │                        │
      │  1. Voice Input        │
      ├───────────────────────►│
      │                        │  2. API Request
      │                        ├─────────────────►
      │                        │
      │                        │  3. Translation
      │  4. Display Result     │◄─────────────────
      │◄───────────────────────┤
```

## 🤔 Assumptions & Trade-offs

### Assumptions
- Users have modern browsers with Web Speech API support (Chrome, Edge)
- English is the default source language
- Active internet connection for real-time communication
- Backend and frontend run on localhost during development

### Trade-offs

**✅ Chosen Approach:**
- **Web Speech API**: Simple integration, native browser support, no external dependencies
- **Socket.io**: Reliable real-time bidirectional communication with automatic reconnection
- **Component-based architecture**: Modular, maintainable, easy to test
- **TypeScript**: Type safety prevents runtime errors
- **Custom hooks**: Reusable logic for socket and speech recognition

**⚠️ Limitations:**
- Web Speech API only works in Chrome/Edge (not Firefox/Safari)
- No persistent storage - translations clear on refresh
- Simple error handling without retry logic
- Mock translations as fallback when API key missing
- No authentication or user management
- Single language source (English only)

**🔮 Future Improvements:**
- Add support for other browsers with polyfills or MediaRecorder API
- Implement audio recording fallback for unsupported browsers
- Add database (PostgreSQL/MongoDB) for translation history
- Support audio file uploads
- Add user authentication and profiles
- Implement translation confidence scores
- Add support for more languages (both source and target)
- Better error handling with exponential backoff retry
- Add comprehensive tests (unit, integration, e2e)
- Performance optimization (debouncing, caching)
- Deploy to production (Vercel, Railway, etc.)
- Add analytics and monitoring
- Implement rate limiting

## 🎤 Browser Support

| Browser | Speech Recognition | Recommended |
|---------|-------------------|-------------|
| Chrome  | ✅ Yes            | ✅ Yes      |
| Edge    | ✅ Yes            | ✅ Yes      |
| Firefox | ❌ No             | ❌ No       |
| Safari  | ⚠️ Limited        | ⚠️ Partial  |

**Note:** For best experience, use Chrome or Edge browsers.

## 🐛 Troubleshooting

### Voice recognition not working
- **Solution 1**: Ensure you're using Chrome or Edge browser
- **Solution 2**: Check microphone permissions in browser settings
- **Solution 3**: Make sure you're on HTTPS or localhost
- **Solution 4**: Try refreshing the page and allowing mic access again

### Translations not appearing
- **Check 1**: Verify backend server is running on port 3001
- **Check 2**: Look for connection status indicator (should be green)
- **Check 3**: Check browser console for errors (F12)
- **Check 4**: Ensure Socket.io connection is established

### Mock translations showing instead of AI translations
- **Check 1**: Verify `.env` file exists in `backend` directory
- **Check 2**: Ensure `OPENROUTER_API_KEY` is set correctly
- **Check 3**: Check backend console for "OpenAI client initialized" message
- **Check 4**: Restart backend server after adding API key

### Port already in use
- **Backend (3001)**: Change PORT in `.env` file
- **Frontend (5173)**: Vite will automatically use next available port

## 🧪 Development

### Adding New Languages

Edit the `SupportedLanguage` type in `frontend/src/types/index.ts`:

```typescript
export type SupportedLanguage = "spanish" | "french" | "german" | "italian";
```

Update language options in `LanguageSelector.tsx` and add translations in backend.

### Customizing Translation Model

Edit `TRANSLATION_MODEL` in `backend/index.js`:

```javascript
const TRANSLATION_MODEL = 'your-preferred-model';
```

## 📝 Scripts

### Backend
```bash
npm start          # Start server
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 🔐 Environment Variables

### Backend `.env`
```bash
OPENROUTER_API_KEY=sk-or-v1-xxxxx    # Your OpenRouter API key
PORT=3001                             # Server port (optional)
```

## 📖 API Documentation

### Socket.io Events

#### Client → Server
- **`translate`**: Send text for translation
  ```typescript
  {
    text: string,
    targetLanguage: SupportedLanguage
  }
  ```

#### Server → Client
- **`translation`**: Receive translation result
  ```typescript
  {
    id: string,
    original: string,
    translated: string,
    targetLanguage: string,
    timestamp: number
  }
  ```

- **`error`**: Receive error message
  ```typescript
  {
    message: string
  }
  ```

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useCallback, useRef)
- Custom React Hooks
- TypeScript interfaces and types
- WebSocket real-time communication
- Web APIs (Speech Recognition)
- Component composition
- State management
- Error handling
- Modern CSS with Tailwind



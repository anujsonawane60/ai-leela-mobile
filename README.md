# AI Leela Mobile App

React Native mobile application for AI Leela LMS platform - public feed version.

## Features

- Public social feed with AI-generated content
- Browse posts from users
- View images and media
- Read-only feed experience
- Light/dark mode support

## Tech Stack

- React Native 0.81.5
- Expo ~54.0.23
- TypeScript
- React Navigation
- Axios for API calls

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- Expo Go app on your mobile device

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

1. Make sure backend is running at `http://192.168.31.173:5000`
2. Start Expo: `npm start`
3. Scan QR code with Expo Go app
4. App will load the public feed

## Project Structure

```
ai-leela-mobile/
├── components/       # Reusable UI components
├── screens/          # App screens
├── navigation/       # Navigation configuration
├── services/         # API and auth services
├── utils/            # Helper functions
├── types/            # TypeScript types
├── constants/        # App constants and theme
└── App.tsx          # App entry point
```

## Configuration

Update API endpoint in `config/api.config.ts`:

```typescript
DEV_BASE_URL: "http://YOUR_IP:5000/api"
```

## License

Proprietary - AI Leela Platform

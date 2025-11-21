# Overview

Aileela is a React Native mobile application built with Expo that serves as a social learning platform focused on AI education and tools. The app combines social feed features, course learning, and AI tool discovery into a unified mobile experience. Users can browse AI-related posts, enroll in courses, discover AI tools, and maintain their learning profile.

The platform targets iOS, Android, and web platforms using Expo's cross-platform capabilities, with a focus on modern mobile UX patterns including gesture navigation, blur effects, and smooth animations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework:** React Native with Expo SDK 54
- Uses Expo's new architecture with React 19
- React Compiler experimental feature enabled for performance optimization
- Supports iOS, Android, and Web platforms with platform-specific optimizations

**Navigation Structure:**
- Bottom tab navigation with 4 main sections (Feed, Learn, Tools, Profile)
- Stack navigators nested within each tab for hierarchical navigation
- Transparent/blur header effects on iOS, solid headers on Android
- Custom floating action button (FAB) overlaying tab bar for post creation

**UI Component System:**
- Theme-aware components using a custom `useTheme` hook
- Light/dark mode support based on system preferences
- Consistent design tokens (Colors, Spacing, BorderRadius, Typography) in centralized theme file
- Reusable screen wrappers for consistent safe area handling and scrolling behavior

**Animation & Interaction:**
- React Native Reanimated for performant animations
- Spring-based micro-interactions on buttons and cards
- Gesture handling via react-native-gesture-handler
- Keyboard-aware scrolling with react-native-keyboard-controller

**State Management:**
- Local component state with React hooks
- No global state management library (Redux/MobX)
- Data fetching and caching handled through AsyncStorage service layer
- Navigation state managed by React Navigation

## Data Storage

**Local Storage:** AsyncStorage for persistent client-side data
- User profile information
- Social posts feed
- Course catalog and enrollment status
- AI tools directory and bookmarks
- Mock data initialized on first app launch

**Storage Service Pattern:**
- Centralized `StorageService` class abstracts AsyncStorage operations
- Async/await pattern for all storage operations
- JSON serialization for complex objects
- Initialization check to seed mock data on first launch

**Data Models:**
- TypeScript interfaces define schema (Post, Course, AITool, UserProfile)
- No backend API currently integrated
- Mock data providers simulate API responses
- Ready for future backend integration through service layer abstraction

## Authentication

**Current State:** No authentication implemented
- Design guidelines specify SSO requirement (Apple Sign-In, Google Sign-In)
- Email/password fallback planned
- Account management features defined but not implemented

**Planned Architecture:**
- Social features require authentication for personalization
- Course enrollment tracking needs user sessions
- Profile data and bookmarks require user identity

## Navigation Patterns

**Screen Hierarchy:**
- Feed Stack: Feed → Post Detail
- Learn Stack: Courses → Course Detail
- Tools Stack: Tools → Tool Detail  
- Profile Stack: Profile (Settings/Account management planned)

**Safe Area & Insets:**
- Custom `useScreenInsets` hook calculates proper padding
- Accounts for header height, tab bar height, and safe area insets
- Consistent spacing applied through screen wrapper components
- Scroll indicator insets adjusted for bottom tab bar

**Platform-Specific Behaviors:**
- iOS: Blur effects on headers and tab bar
- Android: Solid backgrounds, edge-to-edge display
- Web: Fallback to standard ScrollView for keyboard handling

## Error Handling

**Error Boundary Implementation:**
- Class-based ErrorBoundary component wraps entire app
- Custom ErrorFallback UI with developer-friendly error details
- Restart app functionality via expo's reloadAppAsync
- Development mode shows detailed stack traces in modal
- Production mode shows user-friendly error message

## External Dependencies

**Core Expo Packages:**
- expo (~54.0.23) - Core platform and build tooling
- expo-router alternatives: React Navigation for routing
- expo-blur - Native blur effects for iOS
- expo-image - Optimized image loading
- expo-haptics - Tactile feedback
- expo-web-browser - In-app browser functionality
- expo-linking - Deep linking support
- expo-splash-screen - Splash screen management
- expo-glass-effect - Liquid glass effects (iOS)

**Navigation:**
- @react-navigation/native - Core navigation library
- @react-navigation/native-stack - Native stack navigator
- @react-navigation/bottom-tabs - Bottom tab bar
- @react-navigation/elements - Header utilities

**UI & Interaction:**
- react-native-gesture-handler - Gesture system
- react-native-reanimated - Animation library
- react-native-keyboard-controller - Keyboard management
- react-native-safe-area-context - Safe area utilities
- @expo/vector-icons - Icon library (Feather icons)

**Storage:**
- @react-native-async-storage/async-storage - Local data persistence

**Development Tools:**
- TypeScript for type safety
- ESLint with Expo config for code quality
- Prettier for code formatting
- babel-plugin-module-resolver for clean imports (@/ alias)

**Build & Deployment:**
- Replit-specific environment variables for deployment URLs
- Custom build script for static hosting
- Platform-specific bundle identifiers (com.aileela.app)
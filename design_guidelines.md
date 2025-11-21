# aileela Mobile App Design Guidelines

## Authentication Architecture
**Auth Required** - The platform includes social features, course enrollment tracking, and personalized content.

**Implementation:**
- Use SSO for authentication (Apple Sign-In for iOS, Google Sign-In for Android)
- Include email/password as fallback option
- Login screen with:
  - Platform logo and tagline
  - SSO buttons (primary action)
  - Email/password fields (collapsible secondary option)
  - Privacy policy & terms of service links
  - "New to aileela? Sign Up" link
- Account management in Profile > Settings:
  - Log out (with confirmation)
  - Delete account (nested under Settings > Account > Delete with double confirmation)

## Navigation Architecture
**Primary Navigation:** Bottom Tab Bar (4 tabs) + Floating Action Button

**Tabs:**
1. **Feed** - Social feed of AI activity posts
2. **Learn** - Course library and learning content
3. **Tools** - AI tool directory and discovery
4. **Profile** - User account, enrolled courses, saved content

**Floating Action Button:** Create Post (positioned above tab bar center, accessible from Feed and Profile tabs)

**Navigation Hierarchy:**
- Feed Stack: Feed → Post Detail → User Profile (other users)
- Learn Stack: Course Library → Course Detail → Lesson View
- Tools Stack: Tool Directory → Tool Detail
- Profile Stack: My Profile → Settings → Enrolled Courses → Saved Tools

## Screen Specifications

### 1. Social Feed (Home)
**Purpose:** Browse and engage with AI-related activity posts

**Layout:**
- Transparent navigation header with search icon (right) and platform logo (left)
- Scrollable list of post cards with pull-to-refresh
- Top safe inset: headerHeight + Spacing.xl
- Bottom safe inset: tabBarHeight + Spacing.xl

**Components:**
- Post card: User avatar, username, timestamp, post content (text/image), engagement buttons (like, comment, share)
- Story-style categories bar below header (Trending, Following, AI Tools, Tutorials)
- Empty state when no posts available

### 2. Course Library
**Purpose:** Discover and access learning content

**Layout:**
- Default navigation header with title "Courses" and filter icon (right)
- Scrollable content with sections
- Top safe inset: Spacing.xl
- Bottom safe inset: tabBarHeight + Spacing.xl

**Components:**
- "Continue Learning" section (horizontal scroll of in-progress courses)
- Category chips (horizontal scroll): All, AI Basics, ML, Prompt Engineering, Tools
- Course grid (2 columns): Thumbnail, title, instructor, progress bar, duration
- Each course card shows enrollment status

### 3. Course Detail
**Purpose:** View course information and enroll/access lessons

**Layout:**
- Custom header with back button, share icon, bookmark icon, transparent background
- Scrollable content
- Top safe inset: headerHeight + Spacing.xl
- Bottom safe inset: insets.bottom + Spacing.xl
- Floating CTA button at bottom (Enroll or Continue)

**Components:**
- Hero image/thumbnail
- Course title, instructor info, rating
- Key stats row (duration, lessons, level)
- Description text
- Syllabus accordion (expandable lesson list)
- Reviews section

### 4. AI Tools Directory
**Purpose:** Browse and discover AI tools

**Layout:**
- Default navigation header with title "AI Tools" and search icon (right)
- Scrollable content
- Top safe inset: Spacing.xl
- Bottom safe inset: tabBarHeight + Spacing.xl

**Components:**
- Search bar (below header, sticky)
- Category filter chips (All, Writing, Design, Code, Audio, Video)
- Tool cards in vertical list: Icon/logo, tool name, short description, category badge, bookmark icon
- "Featured" section at top with larger cards

### 5. Tool Detail
**Purpose:** View detailed information about an AI tool

**Layout:**
- Custom header with back button, share and bookmark icons
- Scrollable content
- Top safe inset: headerHeight + Spacing.xl
- Bottom safe inset: insets.bottom + Spacing.xl

**Components:**
- Tool logo and name
- Category badges, pricing info
- Description and key features
- Screenshots/demo images (horizontal scroll)
- "Related Tools" section
- Primary CTA button (Visit Website/Try Now)

### 6. Create Post (Modal)
**Purpose:** Share AI-related activities

**Layout:**
- Modal presentation with header (Cancel left, Post right button)
- Form with submit in header
- Safe scrollable content area
- Top safe inset: insets.top + Spacing.xl
- Bottom safe inset: insets.bottom + Spacing.xl

**Components:**
- User avatar and name
- Multi-line text input (main content)
- Media attachment options (image, link to AI tool)
- Privacy selector (Public/Followers)
- Character count indicator

### 7. User Profile
**Purpose:** View personal content and manage account

**Layout:**
- Custom transparent header with settings icon (right)
- Scrollable content with pull-to-refresh
- Top safe inset: headerHeight + Spacing.xl
- Bottom safe inset: tabBarHeight + Spacing.xl

**Components:**
- Profile header: Avatar, name, bio, follower/following counts
- Tab selector: Posts, Courses, Saved Tools
- Content grid based on selected tab
- Edit Profile button (outline style)

## Design System

### Color Palette
**Primary:** Deep Purple (#6B46C1) - represents AI/tech sophistication
**Secondary:** Vibrant Blue (#3B82F6) - learning and progress
**Accent:** Emerald Green (#10B981) - success, completion
**Neutrals:** 
- Background: #FFFFFF (light mode), #0F172A (dark mode)
- Surface: #F8FAFC (light mode), #1E293B (dark mode)
- Text Primary: #1E293B (light mode), #F8FAFC (dark mode)
- Text Secondary: #64748B

### Typography
**Headers:**
- H1: SF Pro Display, 28pt, Bold
- H2: SF Pro Display, 22pt, Semibold
- H3: SF Pro Display, 18pt, Semibold

**Body:**
- Body: SF Pro Text, 16pt, Regular
- Caption: SF Pro Text, 14pt, Regular
- Small: SF Pro Text, 12pt, Regular

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Component Styling
**Cards:** 
- Background: Surface color
- Border radius: 16px
- Padding: md
- No shadow for list items
- Subtle shadow for floating elements only

**Buttons:**
- Primary: Filled with primary color, white text, 12px border radius
- Secondary: Outlined with primary color, 12px border radius
- Height: 48px
- Press feedback: 95% scale + 0.7 opacity

**Icons:**
- Use Feather icons from @expo/vector-icons
- Standard size: 24px
- Tab bar: 26px
- Small icons: 20px

**Floating Action Button:**
- Size: 56x56px
- Position: center above tab bar
- Primary color background
- Plus icon (white)
- Shadow: offset {width: 0, height: 2}, opacity: 0.10, radius: 2

### Required Assets
1. **Platform Logo** (SVG): Modern wordmark for header
2. **Category Icons** (8 items): Custom icons for AI tool categories (Writing, Design, Code, Audio, Video, Image, Data, Other)
3. **Empty State Illustrations** (3 items): No posts, no courses enrolled, no tools saved
4. **Default Avatars** (6 presets): Tech-themed geometric avatars users can select

### Accessibility
- Minimum touch target: 44x44px
- Color contrast ratio: 4.5:1 for text
- All interactive elements have accessible labels
- Form inputs have clear labels and error states
- Loading states for all async operations
- Skeleton screens for content loading
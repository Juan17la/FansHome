I'll craft a comprehensive, scalable prompt for your FansHome project. This will include a complete architecture with pages, components, design system, and Tailwind CSS 4.0 implementation patterns.

---

## 🏗️ **FansHome — Complete Web Layout Prompt**

### **Project Overview**
Design and implement a modern, fast, and clean web application called **FansHome** — a platform for fanfiction writers and readers. The UI must feel premium, responsive, and highly interactive. Use **Tailwind CSS v4.0** as the sole styling engine. Prioritize component reusability, accessibility, and future scalability.

---

## **1. DESIGN SYSTEM & TOKENS**

### **Color Palette**
```css
/* Define these as CSS custom properties in :root */
/* Brand Accents */
  --primary: #8b5cf6;        /* Violet-500: Creative, story-focused primary */
  --primary-hover: #7c3aed;  /* Violet-600 */
  --primary-light: #f5f3ff;  /* Violet-50 */
  --accent: #f43f5e;         /* Rose-500: Likes, hearts, bookmarks */
  --accent-hover: #e11d48;   /* Rose-600 */

  /* Dark Background & Surfaces (Softer on eyes during long reading sessions) */
  --background: #0d1117;     /* Soft charcoal/navy mix — less eye strain than pure slate */
  --surface: #161b22;        /* Cards, sidebars, story previews */
  --surface-elevated: #21262d;/* Modals, floating menus, tag containers */
  --surface-hover: #30363d;   /* Hover states for interactive lists */

  /* Text Hierarchy (Adjusted contrast for long-form reading) */
  --text-primary: #f0f6fc;   /* Soft off-white to prevent high-contrast text "ghosting" */
  --text-secondary: #8b949e; /* Tags, word counts, pairings, publication dates */
  --text-muted: #484f58;     /* Inactive elements, timestamps, disclaimers */

  /* Borders & Structure */
  --border: #30363d;         /* Clean, subtle divider */

  /* Status / Story Metadata (Complete, WIP, Warnings) */
  --success: #238636;        /* Green: Completed stories / status */
  --warning: #d29922;        /* Amber/Yellow: Work in progress (WIP) */
  --error: #f85149;          /* Red: Content warnings, deleted items */
```

### **Typography**
- **Headings**: Inter or Geist, font-weight 700/800
- **Body**: Inter or Geist, font-weight 400/500
- **Mono**: JetBrains Mono or Geist Mono (for code/stats)
- Scale: `text-xs` → `text-sm` → `text-base` → `text-lg` → `text-xl` → `text-2xl` → `text-3xl` → `text-4xl`

### **Spacing & Layout**
- Max content width: `max-w-7xl` (1280px)
- Section padding: `py-12 px-4 sm:px-6 lg:px-8`
- Card border-radius: `rounded-2xl`
- Button border-radius: `rounded-xl`
- Input border-radius: `rounded-lg`

### **Shadows & Effects**
```css
/* Custom shadows for depth */
--shadow-card: 0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -2px rgba(0,0,0,0.3);
--shadow-elevated: 0 20px 25px -5px rgba(0,0,0,0.4), 0 8px 10px -6px rgba(0,0,0,0.4);
--shadow-glow: 0 0 20px rgba(99,102,241,0.3);
```

---

## **2. COMPONENT ARCHITECTURE (Atomic Design)**

### **🔹 ATOMS (Foundation)**
Reusable, stateless, single-purpose components:

| Component | Props | Description |
|-----------|-------|-------------|
| `Button` | `variant`, `size`, `loading`, `disabled`, `icon`, `children`, `onClick` | Primary, secondary, ghost, danger variants. Sizes: sm, md, lg. Loading state with spinner. |
| `Input` | `type`, `label`, `placeholder`, `error`, `helper`, `icon`, `value`, `onChange` | Text, email, password, search. Floating label support. |
| `Badge` | `variant`, `children` | Tag badges: primary, secondary, accent, outline. |
| `Avatar` | `src`, `alt`, `size`, `fallback` | Circular profile photo. Sizes: xs(24px), sm(32px), md(40px), lg(64px), xl(96px). |
| `Icon` | `name`, `size`, `color` | Lucide icons wrapper. |
| `Skeleton` | `width`, `height`, `circle` | Loading placeholder. |
| `Divider` | `orientation`, `className` | Horizontal or vertical line. |
| `Toggle` | `checked`, `onChange`, `label` | Switch component. |
| `Tooltip` | `content`, `position`, `children` | Hover info tooltip. |

### **🔹 MOLECULES (Combinations)**
Small, reusable component groups:

| Component | Props | Description |
|-----------|-------|-------------|
| `SearchBar` | `placeholder`, `value`, `onChange`, `onSearch`, `suggestions` | Netflix-style search with dropdown suggestions, clear button, and keyboard navigation. |
| `BookCard` | `book`, `variant` | The core content unit. **CRITICAL COMPONENT.** See detailed spec below. |
| `ChapterItem` | `chapter`, `isSelected`, `onSelect`, `onRead` | Chapter list item with checkbox, number, title, word count, publish date. |
| `CommentItem` | `comment`, `isAuthor`, `onReply`, `onHide`, `onDelete` | Comment with avatar, name, timestamp, content, reply button, hide button (for author). |
| `StatBadge` | `icon`, `count`, `label` | Small stat display (💾 1.2k saves, ❤️ 856 likes). |
| `TagList` | `tags`, `maxVisible`, `onTagClick` | Horizontal scrollable tag list with "+N more" overflow. |
| `FormField` | `label`, `required`, `error`, `children` | Wrapper for inputs with label, error message, and required indicator. |
| `EmptyState` | `icon`, `title`, `description`, `action` | Illustration + text for empty lists. |
| `ThemePreview` | `theme`, `isSelected`, `onSelect` | Small preview card for profile theme selection. |
| `NotificationToast` | `type`, `message`, `duration`, `onClose` | Auto-dismissing toast notification. |

### **🔹 ORGANISMS (Complex Sections)**
Self-contained, feature-rich sections:

| Component | Props | Description |
|-----------|-------|-------------|
| `BookGrid` | `books`, `columns`, `loading`, `emptyMessage` | Responsive grid of BookCards. 2 cols mobile, 3 tablet, 4-5 desktop. |
| `BookRow` | `title`, `books`, `seeAllLink` | Horizontal scrolling row with section title (like Netflix). |
| `Navigation` | `user`, `isAuthenticated`, `onSearch` | Top navbar: logo, search, nav links, user menu dropdown. |
| `Sidebar` | `items`, `activeItem`, `collapsed` | Collapsible sidebar for writer dashboard. |
| `AuthForm` | `mode`, `onSubmit`, `onSwitchMode` | Login/Register/Recover form container. |
| `CommentSection` | `storyId`, `comments`, `isAuthor`, `onPostComment` | Full comments list + input area. |
| `ChapterSelector` | `chapters`, `selectedIds`, `onSelectionChange` | Multi-select chapter list for reading. |
| `ReaderToolbar` | `mode`, `onModeChange`, `fontSize`, `onFontSizeChange`, `theme` | Floating toolbar for reading preferences. |
| `StoryHeader` | `story`, `isAuthor`, `onEdit`, `onDelete` | Cover, title, tags, stats, action buttons. |
| `ProfileHeader` | `user`, `isOwnProfile`, `onEdit`, `stats` | Banner, avatar, name, bio, follower stats. |
| `ThemePicker` | `themes`, `activeTheme`, `onChange` | Grid of theme previews for profile customization. |
| `RichTextEditor` | `content`, `onChange`, `placeholder` | Google Docs-like editor toolbar + content area. |

### **🔹 TEMPLATES (Page Layouts)**
Reusable page structures:

| Component | Description |
|-----------|-------------|
| `MainLayout` | Navbar + main content area + footer. Handles auth state. |
| `AuthLayout` | Centered card layout for login/register/recover. Split screen with illustration on desktop. |
| `ReaderLayout` | Full-screen reading mode. Minimal chrome, focus on content. |
| `DashboardLayout` | Sidebar + content area for creator tools. |
| `ProfileLayout` | Header + tabbed content area. |

---

## **3. PAGE SPECIFICATIONS**

### **PAGE 1: LANDING PAGE**
**Route:** `/`

**Sections (top to bottom):**
1. **Hero Section**
   - Full-width gradient background (primary to accent subtle)
   - Large headline: "Where Stories Come Alive"
   - Subheadline explaining the platform (2 lines max)
   - Two CTAs: "Start Reading" (primary) + "Start Writing" (secondary/ghost)
   - Floating BookCard previews with subtle animation (3-4 cards staggered)

2. **Features Grid** (3-4 cards)
   - "Easy Upload" — Drag & drop story creation
   - "Smart Tags" — Auto-suggest categories and custom tags
   - "Rich Stats" — Track reads, saves, favorites, reviews
   - "Full Customization" — Profile themes and reading preferences

3. **How It Works** (3 steps)
   - Step 1: Create your story with cover, tags, and description
   - Step 2: Write chapters in our distraction-free editor
   - Step 3: Publish and watch your community grow

4. **Tag & Category Showcase**
   - Horizontal scrollable row of popular tags (Badges)
   - Brief explanation: "Stories are organized by tags and categories. Readers can filter by genre, rating, length, and more. Writers can add up to 10 tags per story."

5. **Social Proof / Stats Bar**
   - "X Stories Published" | "Y Active Readers" | "Z Reviews Written"

6. **Footer**
   - Links: About, Terms, Privacy, Contact
   - Social icons
   - Newsletter signup (email input + button)

---

### **PAGE 2: AUTHENTICATION FLOW**
**Routes:** `/login`, `/register`, `/recover`

**Layout:** AuthLayout (centered card, max-w-md)

#### **2A. LOGIN (`/login`)**
- **Header:** "Welcome Back" + subtitle
- **Form:**
  - Input: Nickname or Email (with icon)
  - Input: Password (with toggle visibility)
  - Checkbox: "Remember me"
  - Button: "Sign In" (full width)
  - Link: "Forgot password?" → `/recover`
  - Divider: "or"
  - Button (ghost): "Continue with Google" (optional future OAuth)
- **Footer:** "Don't have an account? Register" → `/register`

#### **2B. REGISTER (`/register`)**
- **Header:** "Join FansHome" + subtitle
- **Form:**
  - Input: Email (validation: valid email format)
  - Input: Nickname (validation: 3-20 chars, alphanumeric + underscore)
  - Input: Password (validation: 8+ chars, 1 uppercase, 1 number)
  - Input: Confirm Password (must match)
  - Checkbox: "I agree to Terms and Privacy Policy"
  - Button: "Create Account" (full width, disabled until valid)
- **Footer:** "Already have an account? Sign In" → `/login`

#### **2C. RECOVER PASSWORD (`/recover`)**
**Step 1 — Email Input:**
- Header: "Reset Password"
- Input: Email
- Button: "Send Recovery Code"
- Link: "Back to login"

**Step 2 — Code Verification** (shown after valid email):
- Header: "Enter Verification Code"
- 6 individual digit inputs (auto-focus next, backspace goes back)
- Resend timer: "Resend code in 00:59"
- Button: "Verify Code"

**Step 3 — New Password** (after valid code):
- Input: New Password
- Input: Confirm New Password
- Button: "Update Password"
- Success message → redirect to login

---

### **PAGE 3: PRIVATE PROFILE**
**Route:** `/profile` (own profile)

**Layout:** ProfileLayout

**Sections:**
1. **Profile Header**
   - Large Avatar (xl size, editable on hover → "Change Photo" overlay)
   - Nickname (editable → inline input on click)
   - Member since date
   - Stats row: Stories Written | Total Reads | Followers | Following
   - Button: "Edit Profile" → opens theme picker modal

2. **Theme Customization Panel** (collapsible or modal)
   - Grid of ThemePreview cards (8-10 preset themes: Dark, Light, Ocean, Sunset, Forest, etc.)
   - Each preview shows: name, color swatches, "Apply" button
   - Active theme has checkmark indicator

3. **Content Tabs**
   - Tab: "Saved Stories" (default)
   - Tab: "Favorites"
   - Tab: "Reading History"

4. **Book Grid**
   - BookGrid component with user's saved/favorite books
   - EmptyState if no items: "No saved stories yet. Start exploring!"

---

### **PAGE 4: PUBLIC PROFILE**
**Route:** `/u/:nickname`

**Layout:** ProfileLayout (same structure, read-only)

**Sections:**
1. **Profile Header** (same as private, no edit controls)
   - Follow/Unfollow button (if not own profile)
   - Report button (dropdown)

2. **Content Tabs**
   - Tab: "Stories" (default) — shows public stories by this user
   - Tab: "Series" (future feature placeholder)

3. **Book Grid**
   - BookGrid with public stories
   - Each card shows: cover, title, tags (max 3), stats (saves, favorites, chapters)

---

### **PAGE 5: SEARCH / EXPLORE**
**Route:** `/search` or `/explore`

**Layout:** MainLayout with full-width content

**Sections:**
1. **Search Hero**
   - Large centered SearchBar (expanded, prominent)
   - Placeholder: "Search stories, authors, or tags..."
   - Below: Recent searches (pills) + Trending tags

2. **Filter Bar** (sticky on scroll)
   - Dropdown: Sort by (Relevance, Newest, Most Popular, Most Favorited)
   - Dropdown: Category (All, Romance, Fantasy, Sci-Fi, etc.)
   - Dropdown: Status (All, Ongoing, Completed)
   - Dropdown: Length (All, Short, Medium, Long)
   - Toggle: Mature content

3. **Results Grid**
   - BookGrid with search results
   - Loading skeletons while fetching
   - "Load More" button or infinite scroll
   - EmptyState: "No stories found. Try different keywords."

---

### **PAGE 6: HOME / DASHBOARD**
**Route:** `/home` (authenticated) or `/` (redirects here if logged in)

**Layout:** MainLayout

**Sections:**
1. **Welcome Banner** (small, dismissible)
   - "Good evening, {nickname}!" + random writing prompt or reading suggestion

2. **Continue Reading** (horizontal scroll)
   - BookRow with recently opened stories
   - Progress bar on each card (e.g., "Chapter 3 of 12")

3. **Your Favorites** (horizontal scroll)
   - BookRow with favorited stories

4. **Recommended For You** (horizontal scroll)
   - BookRow with algorithm-suggested stories
   - Label: "Because you read [Story Name]"

5. **Trending Now** (horizontal scroll)
   - BookRow with top stories this week

6. **New Releases** (horizontal scroll)
   - BookRow with newest published stories

7. **Categories You Follow** (grid)
   - Category cards with cover images, story counts

---

### **PAGE 7: STORY READER**
**Route:** `/read/:storyId`

**Layout:** ReaderLayout (full screen, minimal UI)

**Components:**
1. **ReaderToolbar** (fixed top, auto-hide on scroll down, show on scroll up)
   - Left: Back button, Story title (truncated), Chapter indicator
   - Center: Mode toggle (📜 Scroll / 📄 Paged)
   - Right: Font size +/-, Theme toggle (Light/Dark/Sepia), Settings (line height, font family)

2. **Chapter Selector** (slide-out panel or modal)
   - Trigger: "Chapters" button in toolbar
   - List of all chapters with checkboxes
   - "Select All" / "Deselect All" buttons
   - Selected chapters are highlighted
   - Word count total for selection shown

3. **Content Area**
   - **Scroll Mode:** Continuous vertical scroll, chapter dividers with titles
   - **Paged Mode:** Book-like pages with prev/next navigation, page numbers
   - Smooth transitions between chapters
   - Progress indicator (thin line at top of viewport)

4. **Navigation Footer** (only in paged mode)
   - Previous Chapter | Progress % | Next Chapter

5. **End of Content**
   - "You've reached the end"
   - Buttons: "Back to Story Page", "Next Story", "Add to Favorites"

---

### **PAGE 8: STORY CREATION FORM**
**Route:** `/story/new`

**Layout:** DashboardLayout

**Form Sections:**
1. **Cover Upload**
   - Large dropzone (dashed border, centered icon + text)
   - Preview of uploaded image with crop/position controls
   - "Remove" button if image exists
   - Recommended size: 600x900px (2:3 ratio)

2. **Story Details**
   - Input: Story Title (required, max 100 chars, counter shown)
   - Textarea: Brief Description (required, max 500 chars, counter)
   - Select: Category (required, dropdown)
   - Tag Input: Tags (type + enter to add, max 10, shown as removable Badges)
   - Toggle: Mature Content (with warning tooltip)
   - Toggle: Allow Comments
   - Toggle: Publish immediately / Save as draft

3. **Actions**
   - Button: "Create Story" (primary, disabled until required fields valid)
   - Button: "Save as Draft" (secondary)
   - Cancel → back to profile

---

### **PAGE 9: STORY WRITER / EDITOR**
**Route:** `/write/:storyId`

**Layout:** DashboardLayout

**Structure:**
1. **Sidebar** (collapsible)
   - Story title (click to edit inline)
   - Chapter list:
     - Each chapter: drag handle, number, title, word count, status (draft/published)
     - Active chapter highlighted
     - Buttons: "Add Chapter", "Reorder" (future)
   - Bottom: Story settings link, Preview link

2. **Editor Area** (main content)
   - **Toolbar** (sticky):
     - Formatting: Bold, Italic, Underline, Strikethrough
     - Alignment: Left, Center, Right, Justify
     - Insert: Link, Horizontal Rule, Image (future)
     - Undo/Redo
     - Word count display (live)
   - **Content Area:**
     - Chapter title input (h1 style, placeholder "Chapter Title")
     - Rich text editor (large textarea with formatting)
     - Auto-save indicator ("Saved 2 min ago" / "Saving..." / "Unsaved changes")
   - **Footer Actions:**
     - Button: "Save Draft"
     - Button: "Publish Chapter" (if draft) / "Update Chapter" (if published)
     - Dropdown: "Publish Options" (schedule, notify followers)

3. **Chapter Management Modal**
   - Rename chapter
   - Delete chapter (with confirmation)
   - Move to different position

---

### **PAGE 10: STORY PAGE (PUBLIC)**
**Route:** `/story/:storyId`

**Layout:** MainLayout

**Sections:**
1. **Story Header**
   - Large cover image (left, 300px wide on desktop, full-width on mobile)
   - Right side:
     - Title (h1)
     - Author row: Avatar + Nickname (link to public profile) + Follow button
     - Description paragraph
     - TagList (all tags)
     - Stats row: ⭐ Rating | 💾 Saves | ❤️ Favorites | 👁️ Views | 📝 Chapters
     - Action buttons: "Read Now" (primary, large), "Add to Library" (secondary), "Share" (ghost)

2. **Content Tabs**
   - Tab: "Chapters" (default) — list of all chapters with publish dates
   - Tab: "Reviews" — rating distribution + comments

3. **Chapter List**
   - Numbered list with chapter titles
   - Lock icon for unpublished/future chapters
   - Word count per chapter
   - "Read from beginning" button at top

4. **Reviews & Comments Section**
   - **Rating Summary:** Average rating (large number), star distribution bar chart, total count
   - **Sort Options:** Top Rated, Newest, Most Helpful
   - **Comment Input** (if authenticated):
     - Star rating selector (1-5, required)
     - Textarea for review text
     - Button: "Post Review"
   - **Comment List:**
     - CommentItem components
     - Author replies are indented with left border, labeled "Author's Response"
     - Hide button visible only to story author (with confirmation modal)

5. **Related Stories** (bottom)
   - BookRow with similar stories by tags

---

## **4. CRITICAL COMPONENT: BOOKCARD**

**Variants:**
- `default`: Standard grid card (cover + footer)
- `compact`: Smaller, no stats, just cover + title overlay
- `horizontal`: Side-by-side (cover left, info right) for lists
- `reading`: Shows progress bar at bottom

**Props:**
```typescript
interface BookCardProps {
  book: {
    id: string;
    title: string;
    cover: string;
    author: { nickname: string; avatar: string };
    tags: string[];
    stats: { saves: number; favorites: number; chapters: number; views: number };
    rating?: number;
    status: 'ongoing' | 'completed' | 'hiatus';
    mature: boolean;
    lastReadChapter?: number;
    totalChapters?: number;
  };
  variant: 'default' | 'compact' | 'horizontal' | 'reading';
  onClick?: () => void;
  onSave?: () => void;
  onFavorite?: () => void;
}
```

**Default Layout:**
```
┌─────────────────────┐
│                     │
│    [COVER IMAGE]    │
│    (aspect 2:3)      │
│                     │
│  ┌───────────────┐  │
│  │ Mature badge  │  │  ← top-left if mature
│  └───────────────┘  │
│                     │
│  ┌───────────────┐  │
│  │ Status badge  │  │  ← top-right (ongoing/completed)
│  └───────────────┘  │
│                     │
├─────────────────────┤
│ Story Title         │  ← truncate 2 lines
│ @author_nickname    │  ← small, muted
│                     │
│ [Tag1] [Tag2] [+2]  │  ← TagList, max 3 visible
│                     │
│ 💾 1.2k  ❤️ 856     │  ← StatBadge row
│ ⭐ 4.8  👁️ 12.5k   │
└─────────────────────┘
```

**Hover Effects:**
- Scale up slightly (`hover:scale-[1.02]`)
- Shadow elevation increase
- "Quick Actions" overlay: Save (bookmark icon), Favorite (heart icon)

---

## **5. RESPONSIVE BREAKPOINTS**
- **Mobile:** < 640px — Single column, bottom nav, hamburger menu
- **Tablet:** 640px - 1024px — 2-3 columns, sidebar becomes drawer
- **Desktop:** > 1024px — Full layout, sidebar visible, 4-5 column grids

---

## **6. INTERACTIONS & ANIMATIONS**
- **Page transitions:** Fade in content (200ms)
- **Card hover:** Scale + shadow (150ms ease-out)
- **Button hover:** Background color shift + slight scale
- **Loading states:** Skeleton screens for all data-dependent sections
- **Infinite scroll:** Smooth loading indicator at bottom
- **Modals/Drawers:** Slide in from right (desktop), bottom sheet (mobile)
- **Toast notifications:** Slide in from top-right, auto-dismiss

---

## **7. ACCESSIBILITY REQUIREMENTS**
- All interactive elements keyboard accessible
- ARIA labels on icon-only buttons
- Focus rings visible (`focus-visible:ring-2 focus-visible:ring-primary`)
- Color contrast WCAG AA minimum
- Reduced motion support (`@media (prefers-reduced-motion: reduce)`)
- Screen reader announcements for dynamic content

---

## **8. SCALABILITY ARCHITECTURE**

### **Folder Structure**
```
src/
├── components/
│   ├── atoms/           # Buttons, inputs, badges, etc.
│   ├── molecules/       # BookCard, SearchBar, CommentItem, etc.
│   ├── organisms/       # BookGrid, Navigation, CommentSection, etc.
│   ├── templates/       # MainLayout, AuthLayout, ReaderLayout, etc.
│   └── icons/           # Custom SVG icons
├── pages/               # Page components (or routes in Next.js)
├── hooks/               # Custom React hooks (useAuth, useTheme, etc.)
├── context/             # React Context providers
├── lib/                 # Utilities, API clients, constants
├── types/               # TypeScript interfaces
└── styles/              # Global CSS, Tailwind config
```

### **State Management Pattern**
- Use React Context for global state (auth, theme, notifications)
- Lift state up to page level for page-specific data
- Keep components as pure as possible, accept data via props

### **API Integration Points** (prepare for future)
- All data fetching in custom hooks (`useStories`, `useProfile`, etc.)
- Loading/error states handled at hook level
- Mock data layer for development

---

## **9. TAILWIND CSS 4.0 SPECIFICS**
- Use `@import "tailwindcss"` in main CSS
- Define custom theme in `@theme` block:
  ```css
  @theme {
    --color-primary: #6366f1;
    --color-surface: #1e293b;
    --font-sans: 'Inter', system-ui, sans-serif;
    --radius-card: 1rem;
  }
  ```
- Use `@apply` sparingly, prefer utility classes directly in JSX
- Leverage `group` and `peer` for complex hover/focus states
- Use `container-queries` for component-level responsiveness where needed

---

## **10. DELIVERABLES**

For each page, provide:
1. **Complete JSX/TSX component** with Tailwind classes
2. **Responsive behavior** described
3. **Loading states** (skeletons)
4. **Empty states** (illustrated)
5. **Error states** (friendly messages)
6. **Mock data** structure for testing

Ensure all components are:
- ✅ Fully typed (TypeScript)
- ✅ Accessible (ARIA, keyboard)
- ✅ Responsive (mobile-first)
- ✅ Theme-aware (respects profile theme)
- ✅ Performant (memoization where needed)


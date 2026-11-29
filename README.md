# Fungram Web

Photo-sharing social web application built with React 18, Vite 8, Redux, Tailwind CSS, and Material UI.

<img src="./src/assets/fungram.png" alt="Fungram preview" width="600" />

## Features

- **Authentication:** Sign in, sign up, persistent JWT sessions, and automatic access token refresh via Axios interceptors (`src/config/fetch.js`).
- **Feed & Explore:** Infinite-scroll home feed and 3-column explore grid with multi-image Swiper carousel (`CarouselImg`).
- **Post Detail Modal:** Native `<dialog>` modal overlay (`/p/:postId`) with background scroll containment, comments (create & delete with confirmation), post deletion, share link copy, and bookmark/like toggles.
- **Create Post:** Drag-and-drop multi-image uploader (up to 10 JPG/PNG images, max 2 MB each) with thumbnail management and caption counter.
- **Unified Profile & Settings:** Single profile route (`/:userNick`) for both own and other users, profile photo upload (Cloudinary via API), bio/username editing with `react-hook-form`, and 3-state theme switcher (`System`, `Light`, `Dark`).

## Tech Stack

- **Build & Test:** Vite 8, Vitest, jsdom, Testing Library
- **UI & Styling:** React 18, Tailwind CSS 3, Material UI (`@mui/material`), `react-icons/bs`, `Plus Jakarta Sans`
- **State & Routing:** Redux, `redux-thunk`, React Router v6
- **Forms & Media:** `react-hook-form`, Swiper 11, SweetAlert2, `react-infinite-scroll-component`

## Getting Started

### 1. Prerequisites

- Node.js `20.x` or newer
- Running instance of [BE-Fungram](https://github.com/msuryasyahruli/BE-Fungram)

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:2525/api/v1
```

(`VITE_API_KEY` and `REACT_APP_API_KEY` are also supported as fallbacks.)

### 4. Available Scripts

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production (outputs to build/)
npm run build

# Preview production build locally
npm run preview

# Run unit tests
npm test
```

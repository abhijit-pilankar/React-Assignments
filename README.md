# React.JS Assignment – Option 1 (22 Hours)

A single progressive React application that implements all four assignments in one codebase. Each assignment builds on the previous one (Assignment 2 continues from 1, Assignment 3 from 2, Assignment 4 tests the full app).

The app displays **10 user profiles** with avatar, name, email, phone, address, website, and company — with loading state, routing, Redux, authentication, and Jest unit tests.

---

## Table of contents

1. [Prerequisites](#prerequisites)
2. [Getting started](#getting-started)
3. [How to run the app](#how-to-run-the-app)
4. [Using the application](#using-the-application)
5. [Assignment coverage checklist](#assignment-coverage-checklist)
6. [API endpoints](#api-endpoints)
7. [App routes](#app-routes)
8. [Environment configuration](#environment-configuration)
9. [Running tests (Assignment 4)](#running-tests-assignment-4)
10. [Production build](#production-build)
11. [Project structure](#project-structure)
12. [Tech stack](#tech-stack)
13. [Troubleshooting](#troubleshooting)
14. [Demo references](#demo-references)

---

## Prerequisites

Install these before running the project:

| Requirement | Minimum version |
|-------------|-----------------|
| [Node.js](https://nodejs.org/) | 18.x or higher (20+ recommended) |
| npm | Comes with Node.js |

Verify installation:

```bash
node --version
npm --version
```

---

## Getting started

### Step 1: Clone or open the project

```bash
cd React-Assignments
```

(Use the full path to this folder on your machine if needed.)

### Step 2: Install dependencies

```bash
npm install
```

This installs React, Vite, Redux, Ant Design, Bootstrap, Axios, Jest, and all other dependencies.

### Step 3: Configure environment (optional)

Copy the example env file if `.env` does not exist:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Default contents:

```env
VITE_MOCK_AUTH=true
```

See [Environment configuration](#environment-configuration) for details.

---

## How to run the app

### Development mode (recommended)

```bash
npm run dev
```

Expected output:

```
VITE v8.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173/** in **Google Chrome** (assignment demos are tested on Chrome).

### Stop the server

Press `Ctrl + C` in the terminal where the dev server is running.

---

## Using the application

### Step 1: Open the app

Go to http://localhost:5173/

- If you are **not logged in**, you are redirected to the **Login** page.
- If you are **already logged in** (token in `localStorage`), you go to the **Dashboard**.

### Step 2: Log in

| Field      | Value (mock mode) |
|------------|-------------------|
| Username   | `user`            |
| Password   | `password`        |

Click **Login**.

- **Success** → Dashboard with 10 user profile tiles.
- **Wrong credentials** → Error message: **"Invalid Login"**.

### Step 3: Explore the dashboard (Assignments 1 & 2)

After login:

1. A **loading spinner** appears while users are fetched (Assignment 1).
2. **Ant Design** user tiles show on all screen sizes (Assignment 2 — responsive).
3. On **large screens (desktop)**, **Bootstrap** cards are also shown (Assignment 1 layout).
4. Each tile/card shows: avatar, name, email, phone, address, website, company.

### Step 4: View a user profile (Assignment 1 — React Router)

- **Click any user card or tile** → navigates to `/users/:id` with full profile details.
- Click **Back to Dashboard** to return.

### Step 5: Edit a user (Assignment 2 — Redux)

1. On a user tile, click **Edit**.
2. Update fields in the **Ant Design Modal** form.
3. Click **Save** → changes are stored in **Redux** (no page reload).

### Step 6: Delete a user (Assignment 2 — Redux)

1. On a user tile, click **Delete**.
2. Confirm in the popconfirm dialog → user is removed from the **Redux** store.

### Step 7: Log out (Assignment 3)

1. Click **Logout** (top-right on the dashboard).
2. Access token is removed from `localStorage`.
3. You are redirected to the **Login** page.

### Step 8: Verify protected routes (Assignment 3)

1. Log out (or open an incognito window).
2. Try to open http://localhost:5173/dashboard directly.
3. You should be **redirected to `/login`** without credentials.

---

## Assignment coverage checklist

### Assignment 1 — Basic app (6 hours)

| Requirement | Implementation |
|-------------|----------------|
| Fetch 10 users from JSON Placeholder API | `src/services/api.js` (mock/real flow) |
| DiceBear avatars per `username` | `src/utils/avatar.js` → `getAvatarUrl()` |
| Loading indicator until data loads | `src/components/LoadingSpinner.jsx` (SpinKit-style) |
| Display profile fields (avatar, name, email, phone, address, website, company) | `UserCardBootstrap`, `UserTile`, `UserDetailPage` |
| Bootstrap UI (desktop) | `react-bootstrap` cards on dashboard (lg+ screens) |
| React Router — card click → profile page | Route `/users/:id` → `UserDetailPage` |
| Functional components & hooks | All components use function components + hooks |

**Demo reference:** https://react-basic-assignment.psamd.now.sh/

---

### Assignment 2 — Advanced app (8 hours, continued from 1)

| Requirement | Implementation |
|-------------|----------------|
| Responsive layout (mobile, tablet, desktop) | Ant Design `Row` / `Col` grid |
| Ant Design: Icons, Buttons, Cards, Grid, Modal, Form | `UserTile`, `EditUserModal`, `DashboardPage`, `LoginPage` |
| Load and display all user tiles | `loadUsers` async thunk + dashboard |
| Edit profile | `EditUserModal` + `updateUser` Redux action |
| Delete tile | `Popconfirm` + `deleteUser` Redux action |
| Redux stores all profiles; edit/delete in Redux | `src/store/usersSlice.js` |

**Demo reference:** https://react-advanced-assignment.psamd.now.sh/

---

### Assignment 3 — Authentication (4 hours, continued from 2)

| Requirement | Implementation |
|-------------|----------------|
| Login page (Username, Password) | `src/pages/LoginPage.jsx` |
| POST `https://hbauth.herokuapp.com/login` | `login()` in `src/services/api.js` |
| Store access token in `localStorage` | `src/utils/storage.js` + `authSlice` |
| GET `https://hbauth.herokuapp.com/users` with Bearer token | `fetchUsers()` with `Authorization: Bearer {token}` |
| Show Assignment 2 dashboard after login | Route `/dashboard` |
| Logout button (top right) | `DashboardPage` header |
| Logout removes token | `logout` action + `removeAccessToken()` |
| Unauthenticated dashboard access → login | `ProtectedRoute` + `RootRedirect` |
| Wrong credentials → "Invalid Login" | `getLoginErrorMessage()` in `src/utils/loginErrors.js` |

---

### Assignment 4 — Jest testing (4 hours)

| Requirement | Implementation |
|-------------|----------------|
| Jest configured as unit test framework | `jest.config.cjs`, `babel.config.cjs` |
| Tests for business logic | `usersSlice`, `authSlice`, `api`, `loginErrors` |
| Tests for rendered UI | `LoadingSpinner`, `ProtectedRoute`, `UserDetailPage` |

**Test files:** `src/__tests__/*.test.js(x)`

---

## API endpoints

### Users data (Assignment 1 schema)

```
GET https://jsonplaceholder.typicode.com/users
```

Response: array of 10 users with `id`, `username`, `name`, `email`, `phone`, `website`, `address`, `company`.

### Avatar images (DiceBear)

```
GET https://avatars.dicebear.com/v2/avataaars/{username}.svg?options[mood][]=happy
```

Example: username `Bret` →  
`https://avatars.dicebear.com/v2/avataaars/Bret.svg?options[mood][]=happy`

### Authentication (Assignment 3)

| Action | Method | URL |
|--------|--------|-----|
| Login | POST | `https://hbauth.herokuapp.com/login` |
| Users (authenticated) | GET | `https://hbauth.herokuapp.com/users` |

**Login request body:**

```json
{
  "username": "your-username",
  "password": "your-password"
}
```

**Authenticated users request header:**

```
Authorization: Bearer <access_token>
```

---

## App routes

| Route | Access | Page |
|-------|--------|------|
| `/` | Public | Redirects to `/login` or `/dashboard` based on auth |
| `/login` | Public | Login form |
| `/dashboard` | Protected | User tiles dashboard (Assignments 1 & 2) |
| `/users/:id` | Protected | Single user profile (Assignment 1) |

---

## Environment configuration

| Variable | Values | Description |
|----------|--------|-------------|
| `VITE_MOCK_AUTH` | `true` (default) | Uses local mock login + JSON Placeholder users |
| `VITE_MOCK_AUTH` | `false` | Uses real `hbauth.herokuapp.com` API |

### Mock mode (`VITE_MOCK_AUTH=true`)

Use when the Heroku auth API is unavailable (common — app shows "No such app" on Heroku).

| Username | Password |
|----------|----------|
| `user` | `password` |

Users data still comes from JSON Placeholder (same 10 users as the assignment).

### Real API mode (`VITE_MOCK_AUTH=false`)

1. Set in `.env`:

   ```env
   VITE_MOCK_AUTH=false
   ```

2. Restart the dev server (`Ctrl+C`, then `npm run dev`).

3. Use **credentials provided by your instructor** for `hbauth.herokuapp.com`.

---

## Running tests (Assignment 4)

### Run all tests once

```bash
npm test
```

Expected result: **7 test suites, 16 tests passed**.

### Run tests in watch mode (during development)

```bash
npm run test:watch
```

### What is tested

| Test file | Covers |
|-----------|--------|
| `usersSlice.test.js` | Redux update, delete, load users |
| `authSlice.test.js` | Login success, logout, localStorage |
| `api.test.js` | Mock login, avatar URL, address formatting |
| `loginErrors.test.js` | "Invalid Login" message logic |
| `LoadingSpinner.test.jsx` | Loading UI render |
| `ProtectedRoute.test.jsx` | Auth redirect vs protected content |
| `UserDetailPage.test.jsx` | Profile page render |

---

## Production build

### Build

```bash
npm run build
```

Output folder: `dist/`

### Preview production build locally

```bash
npm run preview
```

Then open the URL shown in the terminal (usually http://localhost:4173/).

---

## Project structure

```
React-Assignments/
├── public/
├── src/
│   ├── __tests__/           # Jest unit tests (Assignment 4)
│   ├── components/
│   │   ├── EditUserModal.jsx    # Ant Design edit form (Assignment 2)
│   │   ├── LoadingSpinner.jsx   # SpinKit-style loader (Assignment 1)
│   │   ├── ProtectedRoute.jsx   # Auth guard (Assignment 3)
│   │   ├── UserCardBootstrap.jsx# Bootstrap cards (Assignment 1)
│   │   └── UserTile.jsx         # Ant Design tiles (Assignment 2)
│   ├── pages/
│   │   ├── DashboardPage.jsx    # Main dashboard
│   │   ├── LoginPage.jsx        # Login (Assignment 3)
│   │   └── UserDetailPage.jsx   # Profile detail (Assignment 1)
│   ├── services/
│   │   └── api.js               # Login & fetch users
│   ├── store/
│   │   ├── authSlice.js         # Auth state (Assignment 3)
│   │   ├── usersSlice.js        # Users state (Assignment 2)
│   │   └── index.js
│   ├── utils/
│   │   ├── avatar.js
│   │   ├── loginErrors.js
│   │   └── storage.js           # localStorage token
│   ├── App.jsx                  # Routes
│   ├── main.jsx
│   └── setupTests.js
├── .env                         # Local env (not committed if gitignored)
├── .env.example
├── babel.config.cjs
├── jest.config.cjs
├── package.json
├── vite.config.js
└── README.md
```

---

## Tech stack

| Category | Libraries |
|----------|-----------|
| Core | React 19, Vite 8 |
| Routing | React Router v7 |
| State | Redux Toolkit, React Redux |
| UI (Assignment 1) | Bootstrap 5, React Bootstrap |
| UI (Assignment 2 & 3) | Ant Design 6 |
| HTTP | Axios |
| Testing | Jest, React Testing Library, jest-dom |

---

## Troubleshooting

### `npm install` fails

- Ensure Node.js 18+ is installed.
- Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Port 5173 already in use

Vite will try the next port (e.g. 5174). Use the URL printed in the terminal.

Or stop the other process using port 5173.

### Login fails with network error (real API mode)

- Set `VITE_MOCK_AUTH=true` in `.env` for local development.
- Restart the dev server after changing `.env`.

### Blank page or console errors

- Use **Google Chrome**.
- Hard refresh: `Ctrl + Shift + R`.
- Clear `localStorage` for localhost (DevTools → Application → Local Storage → Clear).

### Tests fail

```bash
npm test
```

Ensure you are in the project root and dependencies are installed (`npm install`).

### After logout, still see dashboard

Clear site data or use incognito — an old token may remain in `localStorage`.

---

## Demo references

| Assignment | Official demo |
|------------|----------------|
| Assignment 1 | https://react-basic-assignment.psamd.now.sh/ |
| Assignment 2 | https://react-advanced-assignment.psamd.now.sh/ |

---

## NPM scripts summary

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server → http://localhost:5173 |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Serve production build locally |
| `npm test` | Run all Jest tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

---

## Quick reference — run the app in 3 commands

```bash
npm install
npm run dev
```

Open http://localhost:5173/ → login with `user` / `password` → use the dashboard.

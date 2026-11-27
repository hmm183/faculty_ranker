# VIT-AP Faculty Ranker

VIT-AP Faculty Ranker is a full-stack web application designed for students to search, browse, and rate professors at VIT-AP University. It provides an editorial A–Z faculty directory, regex-backed instant search, qualitative reviews and ratings, and an admin verification/moderation suite.

---

## Key Features

* **A–Z Faculty Directory & Search:** Debounced regex search (`Directory.jsx`, `FacultyList.jsx`) grouping faculty alphabetically without academic title prefixes (`score.js`).
* **Ratings & Reviews:** Authenticated ratings and qualitative reviews on individual faculty profiles (`FacultyProfile.jsx`), guarded against duplicate submissions.
* **Faculty Submissions & Rate Limiting:** Authenticated users can submit new faculty profiles with daily rate-limit controls (`AddFaculty.jsx`).
* **Admin Verification & Access Control:** Admin panels to approve/verify pending faculty entries (`AdminFacultyPanel.jsx`), manage users, and toggle account bans (`AdminUserManagement.jsx`).
* **Authentication & SEO:** Email OTP signup, JWT login, Google OAuth2 (Passport.js), plus per-page metadata/canonical tags (`Seo.jsx`) and XML/HTML sitemaps.

---

## Architecture & Tech Stack

### Frontend (`client/`)
* **Core:** React, React Router
* **Styling:** Tailwind CSS & custom CSS (`Inter` typography, warm editorial light UI)
* **Icons:** Lucide React

### Backend (`server/`)
* **Runtime:** Node.js & Express
* **Database:** MongoDB (via Mongoose)
* **Authentication:** Passport.js (Google OAuth2), JWT (`jsonwebtoken`), `bcrypt`
* **Email & Media:** Nodemailer (OTP & temporary password emails), Cloudinary (`multer-storage-cloudinary` for faculty photos)
* **Deployment:** Configured for Vercel (`vercel.json`, `server/vercel.json`)

---

## Project Structure

```text
faculty_ranker/
├── client/                         # React frontend (plus prebuilt static client/build/)
│   ├── public/                     # index.html, robots.txt, sitemaps/sitemap.xml
│   └── src/
│       ├── components/             # Navbar, Footer, FacultyCard, Login, Signup, Verify, Seo, Admin views
│       ├── context/                # AuthContext
│       ├── hooks/                  # useDebounce, useWindowSize
│       ├── pages/                  # FacultyList, Directory, FacultyProfile, AddFaculty, AboutUs, etc.
│       ├── services/               # facultyService.js
│       ├── styles/                 # Component/page stylesheets
│       └── utils/                  # auth.js, score.js
├── server/                         # Express REST API
│   ├── .env.example                # Required backend environment variables
│   ├── api/                        # Serverless entrypoint
│   ├── config/                     # db.js, passport.js
│   ├── controllers/                # auth, faculty, image, user controllers
│   ├── middleware/                 # jwtAuth.js
│   ├── models/                     # User, Faculty, FacultyLog, Analytics, Log
│   ├── routes/                     # authRoutes, facultyRoutes, userRoutes
│   ├── services/                   # emailService.js
│   └── index.js                    # Express app entrypoint & /api/dashboard, /api/health
├── LICENSE
├── vercel.json
└── README.md
```

---

## API Reference

### Health & Dashboard
* `GET /api/health` — API health check
* `GET /api/dashboard` — Current user dashboard data *(Auth Required)*

### Authentication (`/api/auth`)
* `POST /api/auth/request-otp` — Sends signup verification OTP
* `POST /api/auth/verify-otp` — Verifies OTP and creates account
* `POST /api/auth/signin` — Authenticates user and returns JWT
* `GET /api/auth/google` & `GET /api/auth/google/callback` — Google OAuth2 flow
* `POST /api/auth/logout` — Logs out user *(Auth Required)*

### Faculty (`/api/faculty`)
* `GET /api/faculty/all` — Paginated verified faculty list
* `GET /api/faculty/search` — Regex search across faculty
* `GET /api/faculty/:id` — Single faculty profile & reviews
* `POST /api/faculty` — Submit a new faculty profile *(Auth Required)*
* `POST /api/faculty/rate/:id` & `GET /api/faculty/hasRated/:id` — Submit/check user rating *(Auth Required)*
* `GET /api/faculty/unverified`, `PUT /api/faculty/verify/:id`, `DELETE /api/faculty/:id` — Moderation actions *(Admin Required)*

### Users (`/api/users`) *(Admin Required)*
* `GET /api/users` — List registered users
* `PUT /api/users/ban/:_id` — Ban or unban a user

---

## Meet The Team

| Contributor | Role | Key Contributions | GitHub |
| :--- | :--- | :--- | :--- |
| **183** | DBA & Lead Engineer | Database infrastructure, security protocols, login/jwtAuth, image management, and faculty verification APIs. | [@hmm183](https://github.com/hmm183) |
| **BumbleBee** | Data Visualization Specialist | Responsive search bar, regex-based faculty GET APIs, and core page layouts (including About Us). | [@Vishwa5395](https://github.com/Vishwa5395) |
| **Odd Problem** | Backend & UI Redesign | Rate-limited faculty POST API, user action logging, editorial UI redesign, SEO component, and A–Z directory grouping. | [@oddproblem](https://github.com/oddproblem) |
| **RS** | Frontend Developer | Responsive home interface, paginated results viewing, and styling integration. | [@RaushanShrivastwa](https://github.com/RaushanShrivastwa) |
| **Kunal** | Access Control Specialist | User profile endpoints and ban/unban access control APIs. | [@priyanshuu-02](https://github.com/priyanshuu-02) |

---

## Development Setup

### 1. Backend Setup (`server/`)
1. Navigate to `server/` and copy `.env.example` to `.env`, filling in your values (`MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`, `BACKEND_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, `CLOUDINARY_*`):
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm start
   ```

### 2. Frontend Setup (`client/`)
```bash
cd client
npm install
npm start
```

---

## License

See [LICENSE](LICENSE) for details.

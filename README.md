# Learning Management System (LMS) – Backend

This repository contains the **backend implementation** of a Learning Management System (LMS), developed as part of an **internship assignment**.

The backend focuses on **authentication, role-based access control (RBAC), course management, sequential learning logic, progress tracking, and certificate eligibility**, implemented using **Node.js, TypeScript, Express, and PostgreSQL**.

---
## 🔗 Live Demo

 [Frontend](https://learnova-frontend-lms.vercel.app)  
 [Demo Video](https://drive.google.com/file/d/12lBpISdZUZPBHNhNPvRsO9xbD5kFgX_N/view?usp=sharing)

---

## 🛠 Tech Stack

- **Node.js**
- **TypeScript**
- **Express.js**
- **PostgreSQL**
- **JWT (JSON Web Tokens)** for authentication
- **Jest + Supertest** (basic integration testing)

---

## 👥 User Roles

The system supports **three roles**, enforced using RBAC at the API level:

### 1. Student
- Register and log in
- View only assigned courses
- Access chapters **in strict sequence**
- Complete chapters one by one (no skipping)
- Track progress
- Access course completion certificate after 100% completion

### 2. Mentor
- Log in (requires admin approval)
- Create courses
- Add chapters in sequence
- Assign courses to students

### 3. Admin
- Approve or reject mentor accounts
- Manage users (Mentors)
- Has unrestricted access to system resources

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control using middleware
- Proper HTTP status codes:
  - `401 Unauthorized` – invalid credentials or missing token
  - `403 Forbidden` – insufficient permissions

---

## 📚 Core Features Implemented

### Authentication
- Student registration
- Login for all roles
- Mentor approval check during login

### Course Management
- Mentors can create courses
- Mentors can add chapters with a defined sequence
- Mentors can assign courses to students

### Sequential Learning Logic
- Chapters must be completed **in order**
- Students cannot skip chapters
- Access to chapters is unlocked progressively

### Progress Tracking
- Chapter-level progress stored in the database
- Course completion calculated based on chapter completion

### Certificates
- Certificates are issued **only after 100% course completion**
- Students can access certificates only for fully completed courses

---

## 🗄 Database Design

The backend uses **PostgreSQL** with normalized relational tables:

- `users`
- `courses`
- `chapters`
- `course_assignments`
- `chapter_progress`
- `certificates`

Referential integrity is enforced using foreign keys and constraints.

---

## 🧪 Testing

Basic integration testing is implemented using **Jest and Supertest**.

### Current Test Coverage
- Authentication
- Role-based access control (RBAC)

### Notes on Testing Scope
More extensive integration tests for chapter sequencing and certificate eligibility were explored but ultimately **validated manually using API testing tools** due to time constraints and the complexity of orchestrating real PostgreSQL state with strict RBAC rules.

This reflects real-world engineering trade-offs where **core business logic correctness is prioritized under deadlines**, and automated test coverage is incrementally expanded.

---

## ▶️ Running the Project Locally

### Prerequisites
- Node.js
- PostgreSQL

### Setup

```bash
npm install
````

Create a `.env` file based on `.env.example`:

```env
PORT=8080
DATABASE_URL=<your_database_url>
JWT_SECRET=your_jwt_secret
```

---

### Database Configuration Notes

* The application uses **PostgreSQL**
* When using **Supabase**, ensure the **Session Pooler (PgBouncer) connection string** is used instead of the direct database connection
* This is required for compatibility with IPv4-only hosting platforms (e.g., Render)

Example Supabase pooler URL format:

```text
postgresql://postgres:<PASSWORD>@aws-0-<region>.pooler.supabase.com:6543/postgres
```

---

### Run in Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Start (Production)

```bash
npm start
```

### Run Tests

```bash
npm test
```

---

## 🚀 Deployment

The backend is deployed on **Render** and connected to a **Supabase PostgreSQL** database.

- **Hosting Platform:** Render
- **Database:** Supabase (PostgreSQL via Session Pooler)
- **Environment Configuration:** Managed using environment variables

The production environment uses the same codebase as local development, with deployment-specific configuration provided via environment variables (`DATABASE_URL`, `JWT_SECRET`, etc.).

> Note: The Supabase **Session Pooler** connection is used in production to ensure compatibility with IPv4-only hosting platforms.

---

## 🤖 AI Usage Disclosure

AI tools (ChatGPT) were used responsibly during the development of this backend to:

- Clarify TypeScript and Express.js patterns
- Validate API design and REST conventions
- Reason about role-based access control (RBAC)
- Debug database connectivity and deployment issues
- Review error handling and authentication flows

All AI-assisted suggestions were:

- Reviewed manually
- Adapted to the project’s requirements
- Tested locally and in the deployed environment

This project reflects my understanding, implementation decisions, and ownership of the final backend system.

---

## 📌 Notes

* This repository contains the **backend only**
* Frontend is maintained in a separate repository
* The database is initialized empty; evaluators can register new users to explore the system
* Emphasis was placed on **correctness, security, and business rules** rather than UI concerns

---

## 📄 License

This project was created for **educational and evaluation purposes** as part of an internship assignment.

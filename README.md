
# CareerHub – Job & Internship Portal

A modern, responsive job and internship portal built with React and TypeScript. CareerHub helps users explore career opportunities, search and filter job listings, save interesting opportunities, and manage their job applications through a personalized dashboard.

## 🔗 Project Links

| Resource | Link |
|---|---|
| Live Demo | https://job-internship-portal-xrho.vercel.app/ |
| GitHub Repository | https://github.com/ukAnandhu/job-internship-portal/ |

> **Note:** Replace the placeholder URLs above with your actual deployment and GitHub links.

---

## 📌 Project Overview

CareerHub is a frontend web application designed to provide a simple and user-friendly experience for job seekers.

Users can browse available jobs and internships, view detailed opportunity information, create an account, and manage their saved jobs and applications.

The application focuses on responsive design, reusable React components, authentication flow, dynamic search and filtering, and browser-based data persistence.

## ✨ Key Features

### 🔐 Authentication
- User registration and login.
- Form validation for user inputs.
- Password validation.
- Session management.
- Protected application routes.
- Logout functionality.

### 💼 Job & Internship Listings
- Browse available job and internship opportunities.
- View detailed job descriptions.
- Explore company information and required skills.
- View job responsibilities, requirements, and benefits.

### 🔎 Search & Filtering
- Search opportunities by job title or keyword.
- Filter by location.
- Filter by experience level.
- Filter by salary range.
- Filter by job type.
- Combined search and filtering functionality.

### ⭐ Saved Jobs
- Save interesting job opportunities.
- Remove saved opportunities.
- View saved jobs in a dedicated section.
- Maintain saved jobs separately for each logged-in user.

### 📝 Application Management
- Apply for available opportunities.
- Submit applicant details and application information.
- Prevent duplicate applications for the same job.
- Track application status.
- View previously submitted applications.

### 📊 Personalized Dashboard
- View relevant job opportunities.
- Track saved jobs.
- Monitor submitted applications.
- View recently applied opportunities.
- Display application status information.

### 📱 Responsive User Interface
- Responsive layouts for desktop, tablet, and mobile.
- Mobile-friendly navigation sidebar.
- Consistent UI components.
- Clean and intuitive user experience.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive design |
| React Router DOM | Routing and navigation |
| Lucide React | Icons |
| React Context API | Application state management |
| Browser LocalStorage | Client-side data persistence |
| HTML5 | Application structure |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
careerhub/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── pages/
│   │
│   ├── context/
│   │
│   ├── database/
│   │
│   ├── data/
│   │
│   ├── pages/
│   │   ├── Applications/
│   │   ├── JobDetails/
│   │   ├── Jobs/
│   │   └── SavedJobs/
│   │
│   ├── services/
│   │
│   ├── types/
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run CareerHub locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd careerhub
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit:

```text
http://localhost:5173
```

---

## 💾 Data Persistence

CareerHub currently uses browser LocalStorage for client-side data persistence.

- User registration and session information.
- Saved job information.
- Submitted job applications.
- Application status information.

Application data is maintained separately for individual logged-in users within the browser.

**Note:** This project currently uses frontend-based persistence. It does not use a production backend or a centralized database. Authentication and local storage are intended for demonstration purposes and are not suitable for production security.

---

## 📸 Screenshots

Add screenshots of your application below to demonstrate its interface and functionality.

### Dashboard
<!-- Add dashboard screenshot here -->

### Job Listings
<!-- Add job listings screenshot here -->

### Job Details
<!-- Add job details screenshot here -->

### Saved Jobs
<!-- Add saved jobs screenshot here -->

### Application Management
<!-- Add applications screenshot here -->

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing responsive applications using React and TypeScript.
- Building reusable and maintainable components.
- Implementing client-side authentication flows.
- Managing application state using Context API.
- Working with React Router and protected routes.
- Implementing search, sorting, and filtering functionality.
- Managing user-specific information using LocalStorage.
- Creating structured frontend services and types.
- Handling forms, validation, and application workflows.
- Using Git and GitHub for version control.

---

## 🚀 Future Improvements

- Integrate a dedicated backend API.
- Implement secure server-side authentication.
- Add email verification.
- Introduce a centralized database.
- Add recruiter and employer dashboards.
- Enable resume upload and management.
- Add real-time job listing updates.
- Implement advanced job recommendations.

---

## 👨‍💻 Developer

**Developed as a Frontend Development Project**

GitHub: [Add Your GitHub Profile](YOUR_GITHUB_PROFILE_URL)

---

## 📄 License

This project was developed for learning, portfolio demonstration, and development assignment purposes.

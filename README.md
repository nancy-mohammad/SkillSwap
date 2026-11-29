# SkillSwap
### Share Skills. Learn Together.

**SkillSwap** is a peer-to-peer skill-sharing platform designed to connect people who want to teach and learn new skills. It provides an environment where users can discover teachers, explore different skills, manage learning activities, and exchange knowledge through a credit-based system.

---

## Project Overview

Learning a new skill should be accessible to everyone. However, traditional learning opportunities can be expensive, and people with valuable knowledge do not always have an easy way to share it.

SkillSwap addresses this challenge by creating a community where individuals can exchange knowledge, offer their expertise, and learn from one another.

The platform introduces a credit-based exchange concept in which users can earn credits by teaching and use credits when learning from others.

## Project Objectives

- Encourage collaborative and peer-to-peer learning.
- Connect learners with people who have relevant skills.
- Provide an organized environment for discovering and sharing knowledge.
- Introduce a credit-based skill exchange concept.
- Improve trust through certificate submission and verification workflows.
- Deliver a responsive and user-friendly web experience.

---

## Key Features

### 1. Home Page
- Platform introduction and main navigation.
- Highlights of the SkillSwap concept.
- Featured content and calls to action.

### 2. Explore Skills
- Discover available skills and teachers.
- Browse skill categories and teacher information.
- Explore learning opportunities.

### 3. Teacher Profiles
- Display teacher information.
- Present skills and relevant details.
- Provide access to teacher-related information.

### 4. Booking Interface
- Present booking-related information.
- Organize learning session interactions.

### 5. Credit-Based Exchange
- Introduce the platform's credit system.
- Represent the concept of earning credits through teaching and using credits for learning.

### 6. Certificate Center
- Provide a certificate submission interface.
- Present verification-related information and statuses.

### 7. User Dashboard
- Organize user-related information.
- Present learning and teaching activities.

### 8. Admin Dashboard
- Provide an administrative interface.
- Present certificate review and verification workflows.

### 9. Additional Features
- About page.
- Features page.
- Contact page.
- Authentication interface.
- Responsive navigation.
- Theme toggle.

> **Implementation note:** SkillSwap is developed as a React frontend project. Features involving authentication, bookings, credits, or administrative operations should be understood according to their actual frontend implementation and are not automatically evidence of a connected production backend.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| JavaScript (ES6+) | Application logic and interactions |
| Vite | Development server and build tool |
| CSS3 | Styling and responsive layouts |
| HTML5 | Application structure |
| Git | Version control |
| GitHub | Source code hosting and collaboration |

---

## Project Architecture

The application follows a component-based React architecture to improve code organization, reusability, and maintainability.

```text
SkillSwap/
│
├── public/
│   └── images/
│       ├── book-session.jpg
│       ├── communication.jpg
│       ├── earn-credits.jpg
│       ├── exchange.jpg
│       ├── learn.jpg
│       └── ...
│
├── src/
│   │
│   ├── components/
│   │   ├── BookingItem.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroCarousel.jsx
│   │   ├── Navbar.jsx
│   │   ├── TeacherCard.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── VerificationBadge.jsx
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── data/
│   │   └── sampleData.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Admin.jsx
│   │   ├── Auth.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Explore.jsx
│   │   ├── Features.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── TeacherProfile.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

### Architecture Explanation

- **Components:** Reusable interface elements shared across different pages.
- **Pages:** Individual application views and main website sections.
- **Context:** Shared application state and context management.
- **Data:** Sample data used throughout the application.
- **Services:** Organized API-related functionality.
- **Styles:** Global styling and application presentation.
- **Public:** Static assets, including images.

---

## Getting Started

Follow these instructions to run SkillSwap locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/nancy-mohammad/SkillSwap.git
```

### 2. Navigate to the Project Directory

```bash
cd SkillSwap
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

The application should now be running locally.

---

## Version Control and Collaboration

Git and GitHub are used to manage the source code, track project changes, and support team collaboration.

### Version Control Workflow

The development workflow includes:

1. Initializing a Git repository.
2. Tracking project files using Git.
3. Recording changes through meaningful commits.
4. Maintaining the main branch.
5. Synchronizing the local project with GitHub.
6. Sharing the repository with team collaborators.

### Common Git Commands

```bash
# Check repository status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Describe your changes"

# Push changes to GitHub
git push

# Retrieve the latest changes
git pull
```

**GitHub Repository:**  
https://github.com/nancy-mohammad/SkillSwap

---

## Team Contributions

SkillSwap was developed collaboratively, with team members sharing frontend development responsibilities across application components and features.

The team collaborated on:
- Developing and organizing React components.
- Implementing application pages and layouts.
- Building reusable interface elements.
- Integrating frontend features.
- Improving the overall user experience.
- Maintaining and updating the project source code.

**Team Member:**

- Nancy Mohammad

*Additional team members should be credited here with their full names.*

---

## Deployment

SkillSwap has been deployed and is accessible through its hosted website.

**Live Application:**(https://38d7a004.skillswap-web.pages.dev/)

The deployed version allows users and evaluators to access the application without installing the project locally.

---

## Future Improvements

Potential future enhancements include:

- Implementing a complete backend API.
- Integrating secure user authentication.
- Connecting a database for persistent user information.
- Implementing real-time booking management.
- Developing a fully functional credit transaction system.
- Integrating external certificate verification services.
- Enhancing administrative management features.
- Expanding testing and accessibility support.

---

## Academic Information

**Course:** CSCI426 – Advanced Web Programming  
**Department:** Computer Science and Information Technology  
**Project:** SkillSwap  
**Project Type:** React.js Web Application

---

## Acknowledgment

SkillSwap represents our practical application of frontend development concepts, component-based architecture, collaborative programming, and version control using Git and GitHub.

Through this project, we aimed to create a platform that encourages knowledge sharing and makes learning more collaborative and accessible.

---

<p align="center">
  **SkillSwap — Share Knowledge. Build Skills. Grow Together.**
</p>

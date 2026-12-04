# 🏛️ GovRelief Portal – Government Accident Compensation Claim Management System

A full-stack web application designed to simplify accident compensation claim submission, document verification, and claim tracking for citizens across India.

## 📌 Project Overview

GovRelief Portal is a centralized digital platform that helps accident victims and their families apply for government compensation schemes through an online process.

Citizens can register, submit accident-related claims, upload supporting documents, and track their application status. Government administrators can securely review submitted claims, verify documents, filter applications by state and district, and approve or reject requests.

The platform aims to make accident compensation services more accessible, transparent, and convenient for citizens.

## 🎯 Problem Statement

Many accident victims and their families are unaware of available government compensation schemes and face difficulties accessing financial assistance.

Traditional claim processes can involve complicated paperwork, limited awareness, delayed verification, and a lack of transparency in application tracking.

GovRelief Portal addresses these challenges through a centralized digital system for claim submission, document management, administrative verification, and status notifications.

## ✨ Key Features

### 👤 Citizen Module
- User registration and secure login.
- Google Sign-In integration.
- Password reset through email.
- Submit accident compensation claims.
- Enter claimant and deceased person details.
- Provide accident type, location, state, and district.
- Upload supporting documents and accident evidence.
- View submitted claims and application history.
- Track claim status in real time.
- Receive email notifications about claim updates.
- Manage personal profile and account settings.

### 🏛️ Administrator Module
- Dedicated and separate administrator login.
- Secure administrative dashboard.
- View and manage submitted claims.
- Filter claims by state and district.
- Review claimant and accident information.
- Preview uploaded supporting documents.
- Verify submitted evidence.
- Approve or reject compensation claims.
- Add verification remarks.
- Trigger email notifications after status updates.
- Manage government compensation scheme information.

### 📋 Government Schemes Module
- Display available accident compensation schemes.
- Present scheme descriptions and eligibility information.
- Organize schemes by state and accident category.
- Display scheme posters and important information.
- Help citizens discover relevant government assistance.

### 📧 Notification Module
- Email notifications using EmailJS.
- Claim approval and rejection notifications.
- Application status updates.
- Contact support information.

### 📱 Responsive User Interface
- Responsive layouts for desktop, laptop, tablet, and mobile.
- Modern navigation and dashboard layouts.
- Clean forms and document upload interfaces.
- Interactive cards, status badges, and progress indicators.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | Firebase Authentication |
| File Storage | Cloudinary |
| Email Notifications | EmailJS |
| API Communication | Axios, REST APIs |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
                 CITIZEN
                    |
                    v
             React Frontend
                    |
          Firebase Authentication
                    |
                    v
             Express Backend
                    |
          ---------------------
          |         |         |
          v         v         v
       MongoDB   Cloudinary  EmailJS
          |         |         |
          v         v         v
       User &    Document   Email
       Claims    Storage    Alerts

                    |
                    v
              ADMIN MODULE
                    |
          Review and Verify Claims
                    |
             Approve / Reject
                    |
                    v
           Update Claim Status
                    |
                    v
           Citizen Notification
```

## 🔄 Application Workflow

1. **Registration:** Citizens create an account using email and password or Google Sign-In.
2. **Authentication:** Firebase verifies user authentication.
3. **Claim Submission:** Citizens complete the accident compensation claim form.
4. **Document Upload:** Supporting documents are uploaded through Cloudinary.
5. **Database Storage:** User and claim information is stored in MongoDB.
6. **Administrative Verification:** Government administrators review claim information and uploaded documents.
7. **Decision:** Administrators approve or reject the submitted claims with remarks.
8. **Notification:** Citizens receive email notifications about claim status updates.
9. **Claim Tracking:** Citizens can monitor their application status through their dashboard.

## 📂 Main Project Modules

- Home Page
- User Registration and Login
- Google Authentication
- Forgot Password
- User Dashboard
- Accident Claim Submission
- Document Upload and Preview
- Claim Tracking
- Government Schemes
- Admin Login
- Admin Dashboard
- Claim Verification
- State and District Filtering
- Email Notifications
- Profile and Settings
- Contact Support

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Firebase project
- Cloudinary account
- EmailJS account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd YOUR_PROJECT_FOLDER
```

### 2. Install Frontend Dependencies

Navigate to the frontend directory (or project root if the frontend is located there).

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create the required `.env` files based on your existing application configuration.

Backend configuration may include:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
FIREBASE_PROJECT_ID=your_firebase_project_id
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Frontend configuration may include:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Configure Firebase web authentication settings using the environment variable names expected by your existing frontend code.

**Important:** Environment variable names must match the names used in your source code. Never upload real API secrets, database credentials, private keys, or `.env` files to GitHub.

### 5. Start the Backend

```bash
cd backend
npm start
```

### 6. Start the Frontend

Open another terminal and run:

```bash
npm run dev
```

The application will generally be available at:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

## 🔐 Security Considerations

- Firebase Authentication for user authentication.
- Protected administrative access.
- Backend-side authorization for sensitive operations.
- Secure document storage.
- Environment-based configuration.
- Validation of submitted claim information.
- Protection of sensitive user information.

## 🚀 Future Enhancements

- AI-powered government scheme recommendations.
- Automated document verification.
- Multilingual support for Indian citizens.
- Advanced claim analytics and reporting.
- SMS notifications.
- Integration with verified government compensation databases.
- Improved accessibility for rural citizens.
- Geographical claim analysis and visualization.

## 🎓 Project Information

**Project Name:** GovRelief Portal – Government Accident Compensation Claim Management System

**Project Type:** Full-Stack Web Development Project

**Domain:** Government Services / Social Welfare / Web Application Development

**Primary Objective:** To simplify accident compensation claim submission and verification through a centralized digital platform.

## 👨‍💻 Developer

**Mani Shankar Yellumgudla**

Computer Science and Engineering (Artificial Intelligence & Machine Learning)

Kalasalingam Academy of Research and Education

### Connect With Me

- GitHub: [Mani Shankar](https://github.com/manishankar9in)
- LinkedIn: Add your LinkedIn profile URL here.

---

⭐ If you find this project interesting, consider giving the repository a star!

**Note:** This is an academic/software demonstration project. Actual government scheme eligibility, official verification, and compensation disbursement require integration with authorized government systems and approval from the relevant authorities.

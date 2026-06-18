# AI Resume Analyzer

An AI-powered Resume Analysis and Interview Preparation Platform that helps candidates evaluate their resumes against job descriptions, identify skill gaps, generate interview questions, and receive personalized preparation plans using Google Gemini AI.

---

## Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Secure Logout

### Resume Analysis
- Upload Resume (PDF)
- Extract Resume Content Automatically
- Analyze Resume Against Job Description
- Generate Match Score

### AI Interview Report
- Technical Interview Questions
- Behavioral Interview Questions
- Skill Gap Analysis
- Personalized Preparation Plan
- Role-Based Interview Preparation

### Resume Generation
- Generate Optimized Resume PDF
- Download Resume Directly

### Dashboard
- View Previous Reports
- Access Report History
- Download Generated Documents

---

## Tech Stack

### Frontend
- React
- React Router
- SCSS
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

### AI
- Google Gemini API

### File Processing
- PDF Parsing
- PDF Generation

---

## Project Structure

```bash
AI-Resume-Analyzer
│
├── Backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middlewares
│   │   ├── models
│   │   ├── routes
│   │   └── services
│   │
│   ├── server.js
│   └── package.json
│
├── Frontend
│   ├── src
│   │   ├── features
│   │   │   ├── auth
│   │   │   └── interview
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## How It Works

### Step 1
User uploads a resume PDF.

### Step 2
User enters:
- Self Description
- Target Job Description

### Step 3
Gemini AI analyzes:
- Resume
- Candidate Profile
- Job Requirements

### Step 4
The system generates:
- Match Score
- Technical Questions
- Behavioral Questions
- Skill Gap Analysis
- Preparation Plan

### Step 5
The report is stored and can be revisited later.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/chavanGaneshDatta/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start Backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

---

## API Endpoints

### Authentication

#### Register

```http
POST /api/auth/register
```

#### Login

```http
POST /api/auth/login
```

#### Logout

```http
GET /api/auth/logout
```

---

### Interview Reports

#### Generate Report

```http
POST /api/interview
```

Form Data:

```txt
resume
selfDescription
jobDescription
```

#### Get All Reports

```http
GET /api/interview
```

#### Get Report By ID

```http
GET /api/interview/:id
```

#### Generate Resume PDF

```http
GET /api/interview/:id/resume
```

---

## Sample AI Output

```json
{
  "matchScore": 87,
  "title": "Software Engineering Intern",
  "technicalQuestions": [],
  "behavioralQuestions": [],
  "skillGaps": [],
  "preparationPlan": []
}
```

---

## Future Enhancements

- ATS Score Calculation
- Multi-Resume Comparison
- Mock Interview Simulator
- AI Feedback on Answers
- Resume Improvement Suggestions
- Cover Letter Generation
- Voice-Based Interview Practice

---

## Author

**Chavan Ganesh Datta**

GitHub: https://github.com/chavanGaneshDatta

---

## License

This project is licensed under the MIT License.
# Medical Appointment Booking

CarePoint — Medical Appointment Booking is a React and Vite healthcare appointment application for finding doctors, requesting appointments, managing a patient profile, and submitting reviews.

## Features
- Patient registration and login with API authentication.
- Doctor search by name, specialty, and location, with results navigation.
- Appointment request forms, including a name-and-phone-only form.
- Appointment cancellation with state and localStorage synchronization.
- Profile viewing and editing.
- Application-wide notifications.
- Per-report review submission with a Popup and a disabled “Review Given” state.
- Responsive layout for desktop and mobile.

## Technology
- React 18
- Vite 5
- JavaScript (ES modules)
- CSS
- Vercel Serverless Functions
- Vercel Blob for private registration records

## Requirements
- Node.js 18 or later
- npm
- Git

## Installation
```bash
git clone https://github.com/MuhammadUmerMahar/med_appt.git
cd med_appt
npm install
npm run dev
```

Vite prints the local development URL (normally http://localhost:5173).

## Production build
```bash
npm run build
```

The Vite production output is written to `server/build`.

## API configuration
The serverless authentication endpoints are:
- `POST /api/auth/register`
- `POST /api/auth/login`

Configure these Vercel environment variables before testing authentication:
- `BLOB_READ_WRITE_TOKEN`: private Vercel Blob storage access.
- `JWT_SECRET`: a long, random secret used to sign authentication tokens.

Do not commit real credentials, private tokens, or patient data to this repository.

## Project structure
- `App.jsx`: application composition and notification provider.
- `main.jsx`: React entry point.
- `Sign_Up.jsx`, `Login.jsx`: registration and login forms.
- `Navbar.jsx`: navigation and logout.
- `FindDoctorSearch.jsx`: doctor filtering and results navigation.
- `AppointmentForm.jsx`, `AppointmentFormIC.jsx`: appointment forms.
- `DoctorCard.jsx`: doctor and appointment card with cancellation.
- `GiveReviews.jsx`, `Popup.jsx`: per-report review workflow.
- `ProfileCard.jsx`: patient profile and edit form.
- `Notification.jsx`: shared notification context and UI.
- `api/auth/`: registration and login API handlers.
- `server/build/`: generated production frontend files.

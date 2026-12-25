# MediBook - Doctor Appointment Booking App

## Project Name

**MediBook** is a front-end React application for booking doctor appointments.
It was built as the final project (capstone) for IBM's *Front-End Development*
professional certificate.

## Features

- **Sign Up** — register as a patient or doctor (Role, Name, Email, Password)
- **Login** — authenticate with email and password
- **Find Doctor** — search doctors by name or specialty
- **Book Appointments** — name, phone, date & time (and a lightweight Name/Phone-only form)
- **Reviews** — leave a review with rating and comment
- **Profile** — view and edit your profile, manage/cancel appointments
- **Notifications** — application-wide notification component

## Tech Stack

- React 18
- Create React App (react-scripts)

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run in development mode
npm start

# 3. Create a production build
npm run build
```

The app is served at http://localhost:3000 in development. The production
build is emitted to the `build/` directory.

## Project Structure

```
src/
  App.jsx                 # App shell + Notification integration
  main.jsx                # React entry point
  App.css                 # Styles
  components/
    Navbar.jsx            # Navigation + logout
    Notification.jsx      # Application-wide notifications
    Home.jsx              # Landing page
    Sign_Up.jsx           # Registration (Role/Name/Email/Password)
    Login.jsx             # Login (Email/Password)
    Appointments.jsx      # Booking container
    FindDoctorSearch.jsx  # Doctor search
    AppointmentForm.jsx   # Name/Phone/Date & Time
    AppointmentFormIC.jsx # Name/Phone only
    GiveReviews.jsx       # Review form (disables after submit)
    ProfileCard.jsx       # Profile card + edit form
    DoctorCard.jsx        # Appointment cancel logic
    Profile.jsx           # Profile view
```

# Studify – Student Management System

Studify is a modern and responsive Student Management System developed using Angular. It provides a simple dashboard to manage student records, including adding, viewing, searching, editing, and deleting student information.

## Features

- **Dashboard:** Displays the total number of registered students.
- **Add Student:** Register students with their name, email, course, and age.
- **Student Directory:** View all registered student records in a structured table.
- **Search Students:** Search records using student name, email, or course.
- **Edit Student:** Update existing student information.
- **Delete Student:** Remove student records with confirmation.
- **Form Validation:** Validates required fields, email format, name, and age.
- **Responsive Design:** User-friendly interface for different screen sizes.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- JavaScript
- Node.js
- npm

## Project Structure

```text
src/
└── app/
    ├── components/
    │   ├── dashboard/
    │   ├── student-form/
    │   └── student-list/
    ├── models/
    ├── services/
    ├── app.ts
    ├── app.css
    └── app.routes.ts
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Angular CLI

### Step 1: Clone the Repository

```bash
git clone https://github.com/yugandhar2629/student-management-system.git
```

### Step 2: Navigate to the Project

```bash
cd student-management-system
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
ng serve --open
```

Open the application at:

```text
http://localhost:4200/
```

## Build

To create a production build, run:

```bash
ng build
```

The generated build files will be available in the `dist/` directory.

## Application Screenshots

### Dashboard

![Studify Dashboard](screenshots/dashboard.png)

### Add Student

![Add Student](screenshots/add-student.png)

### Student Directory

![Student Directory](screenshots/student-list.png)

## Data Storage

This project currently uses an in-memory service to manage student records. Student information is maintained while the application is running and resets when the page is refreshed.

## Future Enhancements

- Database integration.
- User authentication and authorization.
- Student profile management.
- Pagination and advanced filtering.

## Conclusion

Studify provides a simple and user-friendly solution for managing student information. The project demonstrates Angular concepts such as components, services, routing, data binding, form validation, and CRUD operations.

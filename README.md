# Student CRUD Application

A full-stack mini project to manage student records, built with a Spring Boot REST API, a MySQL database and a React (Vite) frontend.

## Features

- Add, view, update and delete students
- Search students by name (partial match, case-insensitive)
- Get a single student by ID (API)
- Responsive UI with success and error messages

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 4.2.1, Spring Web MVC, Spring Data JPA |
| Database | MySQL |
| Frontend | React 19, Vite 8, Axios |
| Build and deploy | Maven, Docker |

## Project Structure

```
.
├── src/main/java/in/strikes/CrudOperations/
│   ├── Controller/    # REST endpoints
│   ├── Services/      # Business logic
│   ├── Repository/    # JPA repository
│   ├── Entity/        # Student entity
│   └── Error/         # Error response model
├── src/main/resources/application.properties
├── frontend/          # React + Vite app
├── Dockerfile
└── pom.xml
```

## Getting Started

### Prerequisites

- JDK 21
- MySQL
- Node.js 22.13 or later

### 1. Clone the repository

```bash
git clone https://github.com/Slakshminarayana2006/Student_CRUD-mini_project-sping_boot.git
cd Student_CRUD-mini_project-sping_boot
```

### 2. Create the database

```sql
CREATE DATABASE student_db;
```

Tables are created automatically by Hibernate.

### 3. Set environment variables

Linux / macOS:

```bash
export DB_URL=jdbc:mysql://localhost:3306/student_db
export DB_USERNAME=your_username
export DB_PASSWORD=your_password
```

Windows (PowerShell):

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/student_db"
$env:DB_USERNAME="your_username"
$env:DB_PASSWORD="your_password"
```

### 4. Allow your local frontend (CORS)

The controller only accepts requests from the deployed frontend. For local development, edit `StudentController.java`:

```java
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://frontend-psi-one-a6tkaob97o.vercel.app"
})
```

### 5. Run the backend

```bash
sh mvnw spring-boot:run        # Linux / macOS
mvnw.cmd spring-boot:run       # Windows
```

The API runs at `http://localhost:8080`.

### 6. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

To use a different backend URL, create `frontend/.env`:

```
VITE_API_URL=http://localhost:8080
```

## API Endpoints

Base path: `/api/student`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/create` | Create a student |
| GET | `/getAll` | List all students |
| GET | `/get/{id}` | Get a student by ID |
| GET | `/get-by-name?name=ravi` | Search by name |
| PUT | `/update/{id}` | Update a student |
| DELETE | `/delete/{id}` | Delete a student |

### Sample request body

```json
{
  "name": "Ravi Kumar",
  "age": 20,
  "rollNo": 101,
  "email": "ravi@example.com"
}
```

### Sample error response

```json
{
  "message": "Student not found",
  "success": false
}
```

## Run with Docker (backend)

```bash
docker build -t student-crud .
docker run -p 8080:8080 \
  -e DB_URL=jdbc:mysql://host.docker.internal:3306/student_db \
  -e DB_USERNAME=your_username \
  -e DB_PASSWORD=your_password \
  student-crud
```

On Linux, also add `--add-host=host.docker.internal:host-gateway`.

## Future Improvements

- Server-side input validation
- Unique roll number and email
- Search by ID in the UI
- Global exception handling
- Pagination

## Author

[Slakshminarayana2006](https://github.com/Slakshminarayana2006)

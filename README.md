# 📝 Notes App

A full-stack Notes Application developed using **Spring Boot** as backend and **HTML, CSS, JavaScript, and Bootstrap** as frontend technologies.

This application helps users create, manage, organize, and store their notes easily with features like folders, favorites, search, and trash management.

---

## 🚀 Features

- Create new notes
- View all notes
- Update notes
- Delete notes (move to trash)
- Restore deleted notes
- Mark notes as favorite
- Search notes
- Organize notes using folders
- Responsive user interface
- Persistent data storage

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

### Backend
- Java
- Spring Boot
- REST API

### Storage
- JSON File Storage

### Tools
- Eclipse / IntelliJ IDEA
- VS Code
- Postman
- GitHub

---

## 📂 Project Structure

Notes-App

```
Notes-App
│
├── src/main/java
│   └── com.example.springbootdemo1
│
│       ├── controller
│       │     └── NoteController.java
│       │
│       ├── service
│       │     └── NoteService.java
│       │
│       └── model
│             └── Note.java
│
├── src/main/resources
│
│   └── static
│        ├── index.html
│        ├── style.css
│        └── script.js
│
├── notes.json
└── README.md
```

---

## ⚙️ How To Run The Project

### Step 1: Clone the repository

```
git clone your-github-repository-link
```

### Step 2: Open the project

Open the project using:

- Eclipse
- IntelliJ IDEA

---

### Step 3: Run Spring Boot Application

Run the main Spring Boot class:

```
Springbootdemo1Application.java
```

The application will start at:

```
http://localhost:8080
```

---

### Step 4: Open Frontend

Open:

```
index.html
```

in your browser.

---

## 🔗 API Endpoints

### Get All Notes

```
GET /notes
```

### Add New Note

```
POST /notes
```

Example:

```json
{
"title":"Learning Java",
"content":"Spring Boot Notes",
"folder":"Study"
}
```

---

### Get Note By ID

```
GET /notes/{id}
```

---

### Update Note

```
PUT /notes/{id}
```

---

### Delete Note

```
DELETE /notes/{id}
```

---

## 🎯 Future Improvements

- User login and authentication
- Connect with MySQL database
- Add dark mode
- Add cloud backup
- Add note sharing option

---

## 👩‍💻 Author

Challa Keerthi

B.Tech Student

Rajiv Gandhi University of Knowledge Technologies, Basar

---

## 📌 Project Status

Completed ✅
# 🎓 Exam Excuse Automation System

## 📌 Overview

The Exam Excuse Automation System is a web-based platform designed for
the **University of Hail**.\
It allows **students** to submit excuse documents for exams (such as
medical reports), and enables the **exam committee** to review, approve,
or reject these excuses through an **admin dashboard**.

This system was developed as part of a **graduation project** using
Node.js, Express, MongoDB Atlas, and Multer for file uploads.

------------------------------------------------------------------------

## ⚙️ Features

-   📝 Student portal to submit excuses with file upload (PDF/JPG/PNG).\
-   👨‍💼 Admin portal to view, accept, or reject excuses.\
-   📂 File storage system using Multer.\
-   ☁️ Cloud database integration with **MongoDB Atlas**.\
-   📊 Structured data models with Mongoose.

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **Frontend:** HTML, CSS, JavaScript\
-   **Backend:** Node.js, Express.js\
-   **Database:** MongoDB Atlas (Cloud)\
-   **File Handling:** Multer\
-   **Testing Tools:** Postman / Thunder Client

------------------------------------------------------------------------

## 🚀 Installation & Setup

### 1. Clone the Repository

``` bash
git clone https://github.com/YourUsername/exam-excuse-system.git
cd exam-excuse-system
```

### 2. Install Dependencies

``` bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (use `.env.example` as a
reference).

``` env
MONGO_URI=your_mongodb_atlas_connection
PORT=5000
```

### 4. Run the Server

``` bash
npm start
```

Server will start at: **http://localhost:5000**

------------------------------------------------------------------------

## 📂 Project Structure

    exam-excuse-system/
    │
    ├── server/
    │   ├── models/        # Mongoose models
    │   ├── routes/        # API routes
    │   ├── controllers/   # Logic for handling requests
    │   ├── uploads/       # Uploaded files (excuses)
    │   └── index.js       # Main server file
    │
    ├── client/            # Frontend (HTML/CSS/JS pages)
    ├── .env.example       # Environment variables template
    ├── package.json       # Dependencies & scripts
    └── README.md          # Project documentation

------------------------------------------------------------------------

## 👨‍💻 Usage

-   **Students:** Submit excuses through the form with required details
    and upload proof.\
-   **Admins:** Access dashboard to manage excuses (approve/reject).

------------------------------------------------------------------------

## 📷 Screenshots (Optional)

*(You can add screenshots of student & admin interfaces here)*

------------------------------------------------------------------------

## 📜 License

This project is for educational purposes (University of Hail, 2025).

# 🚀 Backend Project – README

This backend project is built using **Node.js, Express, and MongoDB**.  
The structure is simple, scalable, and easy to understand.

---

## 🧩 Folder & File Explanation

### 🟢 Root Files
- **server.js** → Starts the Express server
- **app.js** → Main app configuration (middlewares & routes)
- **.env** → Stores secret keys and database URL
- **package.json** → Dependencies and scripts
- **README.md** → Project documentation

---

### ⚙️ config/
- **db.js** → Connects MongoDB to the app
- **env.js** → (Optional) Environment variable setup

---

### 🎮 controllers/
Handles the main business logic
- **authController.js** → Login & registration logic
- **userController.js** → User-related operations
- **leaveController.js** → Leave request handling

---

### 🛡️ middlewares/
- **authMiddleware.js** → Protects routes using authentication
- **errorHandler.js** → Central error handling

---

### 🗃️ models/
MongoDB schemas
- **User.js** → User details (name, email, role, password)
- **LeaveRequest.js** → Leave data (dates, reason, status)

---

### 🌐 routes/
Defines API endpoints
- **authRoutes.js** → Authentication routes
- **userRoutes.js** → User routes
- **leaveRoutes.js** → Leave management routes

---

### 🧰 utils/
Reusable helper functions
- **jwtHelper.js** → JWT token handling
- **validateInput.js** → Input validation

---

## ⭐ Why This Structure?

✔ Easy to understand  
✔ Clean and organized  
✔ Secure and scalable  
✔ Beginner-friendly  

---

📌 *This structure makes it easy to add new features without affecting existing code.*

# 🏡 Roommate Finder - Backend

**Live Site:** [https://roommate-finder0.web.app/](https://roommate-finder0.web.app/)

Roommate Finder is a full-stack web application that helps users find and post available rooms for rent. This is the **backend server** built using Node.js, Express.js, and MongoDB.

---

## 🔑 Features

- 🔄 **RESTful API Endpoints** for all room-related operations (Create, Read, Update, Delete).
- 🏠 **Fetch All Rooms** and **Featured Rooms** with separate optimized routes.
- 👤 **User-Based Room Management** – easily retrieve listings created by a specific user.
- 🆕 **Add & Edit Room Listings** with seamless integration to MongoDB.
- ❌ **Delete Room Listings** securely using unique MongoDB ObjectIDs.

---

## 🧪 Tech Stack

- **Node.js** & **Express.js** – Backend Server
- **MongoDB Atlas** – Cloud NoSQL Database
- **dotenv** – Environment Variable Management
- **CORS** – Middleware for Cross-Origin Requests

---

## 🔧 Installation Instructions

1. **Clone the repository:**

   ```bash
   git clone https://github.com/refatkhan/roommate-finder-backend.git
   cd roommate-finder-backend
   ```

2. **Create a `.env` file** in the root directory:

   ```env
   DB_USER=yourMongoDBUsername
   DB_PASS=yourMongoDBPassword
   PORT=3000
   ```

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

---

## 📬 API Endpoints Summary

| Method | Endpoint          | Description                       |
| ------ | ----------------- | --------------------------------- |
| GET    | `/all-rooms`      | Fetch all room listings           |
| GET    | `/room-featured`  | Get top 6 featured rooms          |
| GET    | `/room/:id`       | Get a single room by ID           |
| POST   | `/add-room`       | Add a new room listing            |
| DELETE | `/room/:id`       | Delete a room by ID               |
| PUT    | `/edit-room/:id`  | Update room details               |
| GET    | `/my-room/:email` | Get all rooms posted by a user    |
| GET    | `/featured`       | Get all rooms marked as available |

---

## 📁 License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 👩‍💻 Author

Email: refatkhan807@gmail.com  
GitHub: [refatkhan](https://github.com/refatkhan)

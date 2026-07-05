# 🤖 GPT Clone

A full-stack ChatGPT-inspired web application built with **React**, **Vite**, **Express.js**, and **MySQL**. Users can send messages through a modern chat interface, receive AI-style responses, and store conversations in a MySQL database using a RESTful API.

> 🚧 This project was built for learning purposes to practice full-stack web development, REST APIs, React, Express, and MySQL.

---

# 📸 Screenshots

## 🏠 Home Page

![Home Page](./screenshots/homepage.png)

## 💬 Conversation

![Conversation](./screenshots/conversation.png)

## 🗄️ Database

![Database](./screenshots/database.png)

---

# ✨ Features

- 💬 ChatGPT-inspired user interface
- ⚡ Real-time messaging
- 📥 Stores conversations in MySQL
- 🔄 RESTful API communication
- 📱 Responsive design
- 🎨 CSS Modules styling
- ⏳ Loading indicator while waiting for responses
- 🧩 Component-based React architecture
- 🛠️ Express.js backend
- 💾 Persistent database storage

---

# 🛠️ Technologies Used

## Frontend

- React
- Vite
- JavaScript (ES6+)
- CSS Modules
- Axios

## Backend

- Node.js
- Express.js
- MySQL
- dotenv

---

# 🏗️ Architecture

```text
React
   │
Axios
   │
Express API
   │
Router
   │
Controller
   │
Service
   │
MySQL Database
```

---

# 📁 Project Structure

```text
gpt-clone/
│
├── backend/
│   ├── db/
│   ├── src/
│   ├── package.json
│   └── index.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── homepage.png
│   ├── conversation.png
│   └── database.png
│
├── README.md
└── .gitignore
```

# 🚀 Getting Started

## Prerequisites

Before running this project, install:

- Node.js
- npm
- MySQL
- Git

---

# 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/redseatransport/GPT_Clone.git
```

Navigate to the frontend:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

---

# ⚙️ Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3888

DB_HOST=localhost
DB_USER=YOUR_DB_USERNAME
DB_PASSWORD=YOUR_DB_PASSWORD
DB_DATABASE=gpt-clone
```

Start the backend server:

```bash
npm run dev
```

---

# 📌 API Endpoints

## Get Conversations

```http
GET /api/chat/conversations
```

Returns all conversations.

---

## Create Conversation

```http
POST /api/chat/conversations
```

Request Body

```json
{
  "question": "Hello"
}
```

Response

```json
{
  "success": true,
  "message": "Conversation posted successfully."
}
```

---

# 🔮 Future Improvements

- 🤖 Integrate OpenAI or Gemini API
- 🔐 User Authentication
- 📚 Conversation History
- 🔍 Search Conversations
- 🌙 Dark / Light Theme
- 📝 Markdown Code Highlighting
- 📎 File Upload Support
- 🧠 Streaming AI Responses
- 💬 Multiple Chat Sessions

---

# 🙏 Acknowledgements

- React
- Vite
- Express.js
- MySQL
- Axios
- OpenAI (UI Inspiration)

---

# 👨‍💻 Author

**Siyoum Teshome**

Full Stack Developer Student

GitHub:
https://github.com/redseatransport

---

# 📄 License

This project was created for educational purposes only.

It is not affiliated with or endorsed by OpenAI.
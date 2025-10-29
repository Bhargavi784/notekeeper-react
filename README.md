

# NoteKeeper

NoteKeeper is a responsive web application for creating, editing, deleting, and storing notes. It supports offline usage via local storage and syncs to a backend (Node.js + Express + MongoDB).

---

## 🛠️ Features

- Create, read, update, delete (CRUD) notes  
- Search and filter notes  
- Offline support (via local storage)  
- Responsive design (mobile and desktop support)  
- Backend API endpoints for note management  

---

## 🧩 Tech Stack

| Layer        | Technology          |
|---------------|---------------------|
| Frontend      | React.js            |
| Backend       | Node.js, Express.js |
| Database      | MongoDB             |
| APIs          | REST                |
| Storage       | Local Storage        |

---

## 🚀 Setup & Installation

1. Clone the repo  
   ```bash
   git clone https://github.com/Bhargavi784/notekeeper.git
   cd notekeeper

2.Install frontend dependencies

cd src
npm install


3.Install backend dependencies

cd ../backend
npm install


4.Configure environment variables

Set MongoDB URI

Port settings

Start backend server

npm run start


5.Start frontend

cd ../src
npm start


6.Visit http://localhost:3000 in browser

📂 Project Structure
notekeeper/
├── backend/         # API server (Express, MongoDB)
├── src/             # Frontend React app
├── public/          
├── .gitignore
├── README.md
└── package.json

✅ Usage

Open the app in browser

Create, edit, delete notes

Search notes

Works offline (notes saved locally)

Syncs with backend when online

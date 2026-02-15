# 📝 WebSocket-Powered Kanban Board

## 📌 Project Overview

This is a **real-time Kanban board** where users can **add, update, delete, move tasks between columns, assign priority & category, upload attachments, and visualize progress**.  

**Technologies used:**  
- React.js (frontend UI)  
- Node.js + WebSocket (Socket.IO) backend for real-time updates  
- Vitest + React Testing Library for unit & integration tests  
- Playwright for end-to-end testing  

---

## 📂 Project Structure
kanban-project/
│── backend/
│ ├── server.js
│ ├── package.json
│
│── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── KanbanBoard.jsx
│ │ ├── tests/
│ │ │ ├── unit/
│ │ │ ├── integration/
│ │ │ ├── e2e/
│ ├── package.json
│
└── README.md

---

## 📌 Kanban Overview

Kanban visually organizes tasks into columns representing different stages:  

To Do In Progress Done

Task A → Task B → Task C
Task D → Task E → Task F

**Columns:**  
- To Do  
- In Progress  
- Done  

---

## 🚀 Features

- Create, update, delete tasks  
- Drag-and-drop tasks between columns  
- Assign priority (Low, Medium, High)  
- Assign category (Bug, Feature, Enhancement)  
- Upload attachments (images, PDFs)  
- Real-time updates using WebSocket (Socket.IO)  
- Task progress visualization with charts  

---

## 🧪 Testing

**Unit & Integration Testing:**  
- Vitest + React Testing Library  
- Test adding, updating, deleting tasks  
- Validate WebSocket sync and drag-and-drop functionality  

**End-to-End Testing:**  
- Playwright  
- Test task creation, movement, deletion, priority/category selection, file upload, and graph updates  

---

## 🔗 Useful Links

- [Trello](https://trello.com/) – Popular Kanban app  
- [Jira Kanban](https://www.atlassian.com/software/jira) – Agile development Kanban  
- [Wekan](https://github.com/wekan/wekan) – Open-source Trello alternative  
- [Planka](https://github.com/plankanban/planka) – Open-source React Kanban  

---

## ⚡ How to Run

1. **Clone the repository:**

```bash
git clone https://github.com/Soujanya-03/kanban-project.git

2. **Navigate to the project folder:**
```bash
cd kanban-project
3.Install dependencies:

npm install
4.Start the backend server:

cd backend
node server.js
5. **Start the frontend app:**
```bash
cd frontend
npm start
---

## ✅ Evaluation Criteria

| Criteria                        | Weightage |
| --------------------------------|-----------|
| WebSocket Implementation         | 10%       |
| React Component Structure        | 10%       |
| Testing (unit, integration, E2E)| 50%       |
| Code Quality & Best Practices    | 20%       |
| UI & UX                          | 10%       |


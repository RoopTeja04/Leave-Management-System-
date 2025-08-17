
# 🏢 Mini Leave Management System (MERN + Tailwind)

## 📌 Overview
This is a **Leave Management System** built as an assignment project using the **MERN stack (MongoDB, Express, React, Node.js) + Tailwind CSS**.

The system allows:
- Adding employees with details
- Applying for leaves
- Approving/Rejecting leaves (HR Dashboard)
- Viewing leave balance per employee

---

## 🚀 Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Deployment**: (Optional) Render (backend), Vercel (frontend)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/RoopTeja04/Leave-Management-System-.git
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:
```
MONGO_URI=mongodb+srv://leave_mangement_system:LMS@cluster0.kdafnmy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
```

Run backend:
```bash
npm run dev
```

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

---

## 📡 API Endpoints

### Employees
- `POST /employees` → Add employee  
- `GET /employees` → Get all employees  
- `GET /employees/:id/balance` → Get leave balance for an employee  

### Leaves
- `POST /leaves/apply` → Apply for leave  
- `GET /leaves` → Fetch all leave requests (HR view)  
- `PATCH /leaves/:id` → Approve/Reject leave  

---

## 🛠️ Features & Validations
- Add Employee with (Name, Email, Department, Joining Date)
- Apply Leave with (startDate, endDate, reason)
- HR can Approve / Reject leave requests
- Employee leave balance updates automatically on approval

### ✅ Edge Cases Handled
- Leave before joining date
- End date before start date
- More days than available balance
- Overlapping leave requests
- Employee not found
- Invalid status for approval/rejection
---

## 🏗️ High Level Design (HLD)
**Architecture**:
- React (Frontend) → Express APIs (Backend) → MongoDB (Database)
![HLD Diagram](/docs/HLD_Diagram.png)

Workflows:
1. HR adds employees → Stored in DB
2. Employee applies leave → Validations → Saved in DB (Pending)
3. HR approves/rejects → Balance updated
4. Employee can check leave balance anytime

---

## 🔮 Future Improvements
- Authentication & Role-based Access (Admin/Employee)
- Holiday calendar integration
- Email/Slack notifications
- Reporting & analytics (monthly leave usage)
- CI/CD deployment pipeline

---

## 👨‍💻 Author
**Roop Teja G** <br>
Assignment Project built using **MERN + Tailwind** (Aug 2025).

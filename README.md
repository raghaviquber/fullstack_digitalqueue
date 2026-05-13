FullStack Digital Queue
A modern full-stack digital queue management system built to simplify token handling, queue tracking, and real-time updates for users and administrators.
Features
User Authentication (Login/Register)
Queue Token Generation
Real-Time Queue Tracking
Dashboard for Queue Monitoring
Frontend and Backend Integration
REST API Support
Responsive UI
Socket-based Real-Time Updates
Tech Stack
Frontend
React.js
Vite
Tailwind CSS
Backend
Node.js
Express.js
Database
MongoDB
Other Tools
Socket.IO
JWT Authentication
📂 Project Structure
fullstack_digitalqueue/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── ...
│
└── README.md
Installation
Clone Repository
git clone https://github.com/raghaviquber/fullstack_digitalqueue.git
Install Frontend Dependencies
cd frontend
npm install
Install Backend Dependencies
cd ../backend
npm install
Run the Project
Start Backend
npm run server
Start Frontend
npm run dev
Environment Variables

Create a .env file inside the backend folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
📌 Future Improvements
Admin Analytics Dashboard
SMS/Email Notifications
Appointment Booking
QR-based Queue Access
Multi-Branch Queue Handling
👩‍💻 Author

Developed by Raghavi,Sritha ,Harshitha

📄 License

This project is for educational and learning purposes.

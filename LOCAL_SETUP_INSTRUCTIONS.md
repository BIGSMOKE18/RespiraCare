# 🏥 PulmoCare - Local Setup Instructions

## Prerequisites
Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **Yarn** package manager - Install via: `npm install -g yarn`
- **Python** (v3.9 or higher) - [Download here](https://www.python.org/downloads/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)

## 📦 Project Structure

```
pulmocare-project/
├── frontend/          # React frontend application
├── backend/           # FastAPI backend server
└── README.md         # This file
```

---

## 🚀 Setup Instructions

### 1️⃣ Extract the Project

```bash
# Extract the zip file
unzip pulmocare-project.zip
cd pulmocare-project
```

### 2️⃣ Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
yarn install

# Create environment file
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=http://localhost:8001
EOF

# Start the development server
yarn start
```

The frontend will be available at: **http://localhost:3000**

---

### 3️⃣ Backend Setup

Open a **NEW terminal window** and run:

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
cat > .env << 'EOF'
MONGO_URL=mongodb://localhost:27017/
DB_NAME=pulmocare
EOF

# Start the backend server
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

The backend API will be available at: **http://localhost:8001**

---

### 4️⃣ MongoDB Setup

Open a **NEW terminal window** and run:

```bash
# Start MongoDB service
# On macOS (with Homebrew):
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod

# On Windows:
# MongoDB should start automatically as a service
# Or run: net start MongoDB
```

To verify MongoDB is running:
```bash
mongosh
# You should see the MongoDB shell if it's running correctly
```

---

## ✅ Verification

Once all services are running, you should have:

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:8001
3. **API Docs**: http://localhost:8001/docs (Swagger UI)
4. **MongoDB**: mongodb://localhost:27017

---

## 🎨 Current Features (Frontend Only)

The current version includes:
- ✅ Premium medical UI with navy blue + gold theme
- ✅ 6 diagnostic service cards with mock data
- ✅ Interactive toast notifications
- ✅ Professional header and footer
- ✅ Responsive design
- ⚠️ **Mock data only** - backend integration pending

---

## 🔧 Troubleshooting

### Port Already in Use

**Frontend (Port 3000):**
```bash
# Find and kill process on port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Backend (Port 8001):**
```bash
# macOS/Linux:
lsof -ti:8001 | xargs kill -9
# Windows:
netstat -ano | findstr :8001
taskkill /PID <PID> /F
```

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
# macOS/Linux:
ps aux | grep mongod

# Test connection
mongosh --eval "db.version()"
```

### Module Not Found Errors

**Frontend:**
```bash
cd frontend
rm -rf node_modules package-lock.json yarn.lock
yarn install
```

**Backend:**
```bash
cd backend
pip install --upgrade pip
pip install -r requirements.txt
```

---

## 📝 Environment Variables

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017/
DB_NAME=pulmocare
```

---

## 🛠️ Development Commands

### Frontend
```bash
yarn start          # Start dev server
yarn build          # Build for production
yarn test           # Run tests
```

### Backend
```bash
uvicorn server:app --reload              # Start with auto-reload
python -m pytest                          # Run tests (when added)
```

---

## 🚧 Next Steps (Backend Development)

To make the platform fully functional, you'll need to:

1. **Implement API endpoints** for diagnostic services
2. **Add file upload** functionality for X-ray/CT scans
3. **Integrate AI models** for disease prediction
4. **Build authentication** system
5. **Connect frontend** to real backend APIs

---

## 📚 Tech Stack

- **Frontend**: React 19, Tailwind CSS, Shadcn UI, Lucide Icons
- **Backend**: FastAPI, Python 3.9+
- **Database**: MongoDB
- **Fonts**: Playfair Display (headings), Inter (body)

---

## 🆘 Need Help?

If you encounter any issues:
1. Check all services are running (Frontend, Backend, MongoDB)
2. Verify environment variables are set correctly
3. Check console logs for error messages
4. Ensure all prerequisites are installed

---

## 📄 License

This project is part of the PulmoCare medical diagnostic platform.

---

**Built with ❤️ for Healthcare**

# JewelHaat Local Development Guide

This guide explains how to quickly run the **JewelHaat** platform locally on your Mac.

## 🚀 Quick Start (Recommended)

I have created two easy-to-use scripts in the project root directory. Open two separate Terminal windows and run:

### 1. Start the Backend (API)
In Terminal window #1:
```bash
./start_backend.sh
```
*   **URL:** [http://localhost:8000](http://localhost:8000)
*   **API Docs:** [http://localhost:8000/api/docs](http://localhost:8000/api/docs)
*   This script uses the `venv_new` virtual environment configured during setup.

### 2. Start the Frontend (Website)
In Terminal window #2:
```bash
./start_frontend.sh
```
*   **URL:** [http://localhost:3000](http://localhost:3000)
*   This script uses the pre-installed Node.js environment on your system to run the Next.js development server.

---

## 🛠 Manual Commands

If you prefer to run the commands manually:

**Backend:**
```bash
cd backend
../venv_new/bin/python3 -m uvicorn main:app --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
PATH=/Users/apple/Library/Caches/ms-playwright-go/1.50.1:$PATH ./node_modules/.bin/next dev
```

---

## 🧩 Recommended VS Code Extensions

To make your development experience smoother, I recommend these extensions:

1.  **Thunder Client**: An alternative to Postman. Test your API endpoints (`http://localhost:8000/api/...`) directly inside VS Code.
2.  **Console Ninja**: Displays `console.log` output and errors directly in your editor next to the code. Great for debugging the frontend.
3.  **Tailwind CSS IntelliSense**: Essential for styling. It provides autocomplete for the utility classes used in our components.
4.  **ESLint**: Helps catch code errors and maintain consistent styling in the React files.
5.  **Python**: Provides IntelliSense and debugging support for our FastAPI backend.

---

## 🔑 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@jewelryplatform.com` | `admin123` |
| **Manufacturer** | `manufacturer@jewelrycrafts.com` | `mfr123` |
| **Demo Reseller** | `demo@mystore.com` | `demo123` |

**Demo Store Link:** [http://localhost:3000/store/sparkle-jewels](http://localhost:3000/store/sparkle-jewels)

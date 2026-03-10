# Deployment Guide

## 1. User & Database Setup (MongoDB Atlas)

1.  Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a **Cluster** (M0 Sandbox is free).
3.  In **Database Access**, create a user (e.g., `admin`) and password.
4.  In **Network Access**, allow access from anywhere (`0.0.0.0/0`).
5.  Go to **Database** > **Connect** > **Drivers**, copy the connection string.
    -   Replace `<password>` with your user password.

## 2. Backend Deployment (Render.com)

1.  Sign up for [Render](https://render.com/).
2.  Click **New +** and select **Web Service**.
3.  Connect your GitHub repository.
4.  Standard configuration:
    -   **Name**: `bloodbank-api`
    -   **Region**: Closest to you
    -   **Root Directory**: `server`
    -   **Runtime**: Node
    -   **Build Command**: `npm install`
    -   **Start Command**: `node server.js`
5.  **Environment Variables**:
    -   `MONGODB_URI`: Your MongoDB connection string.
    -   `JWT_SECRET`: A random string for security.
    -   `NODE_ENV`: `production`
6.  Click **Create Web Service**. Wait for the "Live" status.
7.  Copy your backend URL (e.g., `https://bloodbank-api.onrender.com`).

## 3. Frontend Deployment (Vercel)

1.  Sign up for [Vercel](https://vercel.com/).
2.  Click **Add New...** > **Project**.
3.  Import your GitHub repository.
4.  Configure Project:
    -   **Root Directory**: Edit and select `client`.
    -   **Framework Preset**: Vite
    -   **Build Command**: `npm run build`
    -   **Output Directory**: `dist`
5.  **Environment Variables**:
    -   `VITE_API_URL`: Paste your Render Backend URL (e.g., `https://bloodbank-api.onrender.com`).
    -   **Note**: Append `/api` if your client code expects simple relative paths, but `VITE_API_URL` logic usually handles the base. In `App.jsx`/`AuthContext.jsx` we used `axios.defaults.baseURL`.
    -   *Correction*: Set `VITE_API_URL` to `https://bloodbank-api.onrender.com/api`.
6.  Click **Deploy**.

## 4. Verification

1.  Open your Vercel URL.
2.  Allow Location Access when prompted.
3.  Register a new account.
4.  Check if map loads and you can see dummy banks (you may need to seed the database first using Postman or a script, see below).

## 5. Seeding Data (Optional)

Since the database starts empty, you won't see any banks. You can use Postman to POST to your backend URL:

**POST** `https://bloodbank-api.onrender.com/api/auth/register`
(Create an admin user first or use a temporary endpoint to seed banks).

*Tip*: You can modify `server/server.js` temporarily to auto-seed if the DB is empty, or wrote a small script to run locally connected to the remote DB.

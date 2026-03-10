# Blood Bank Locator (LifeFlow)

A production-ready MERN stack application for locating nearby blood banks, viewing real-time inventory, and managing urgent blood requests.

## Features

-   **Geospatial Search**: Find blood banks near you using MongoDB's `2dsphere` index.
-   **Real-time Inventory**: Live updates of blood stock using Socket.IO.
-   **Role-based Access**: Separate dashboards for Donors, Blood Banks, and Admins.
-   **Interactive Map**: Leaflet.js integration for visual location tracking.
-   **Responsive Design**: Mobile-first approach using Tailwind CSS.

## Tech Stack

-   **Frontend**: React, Vite, Tailwind CSS, Leaflet, Socket.IO Client
-   **Backend**: Node.js, Express, MongoDB, Socket.IO, JWT
-   **Database**: MongoDB Atlas (Free Tier)
-   **Maps**: OpenStreetMap (Free)

## Setup Instructions

### Prerequisites

-   Node.js (v14+)
-   MongoDB Atlas Account (or local MongoDB)

### 1. Clone & Install

```bash
git clone <repository-url>
cd bloodbank-locator

# Install Backend Dependencies
cd server
npm install

# Install Frontend Dependencies
cd ../client
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

Create a `.env` file in the `client` directory (optional if defaults work):

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Locally

Start the backend server:

```bash
cd server
npm run dev
```

Start the frontend development server:

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deployment

### Backend (Render)

1.  Push code to GitHub.
2.  Create a new Web Service on Render.
3.  Connect your repository.
4.  Root Directory: `server`
5.  Build Command: `npm install`
6.  Start Command: `node server.js`
7.  Add Environment Variables (`MONGODB_URI`, `JWT_SECRET`).

### Frontend (Vercel)

1.  Push code to GitHub.
2.  Import project in Vercel.
3.  Root Directory: `client`
4.  Framework Preset: Vite
5.  Build Command: `npm run build`
6.  Output Directory: `dist`
7.  Add Environment Variable: `VITE_API_URL` (Your Render backend URL).

## API Endpoints

-   `POST /api/auth/register`: Register new user
-   `POST /api/auth/login`: Login user
-   `GET /api/banks/nearby`: Find banks within radius
-   `GET /api/inventory/:bankId`: Get bank inventory
-   `POST /api/inventory/:bankId`: Update inventory (Protected)
-   `POST /api/requests`: Create urgent request (Protected)

## License

MIT

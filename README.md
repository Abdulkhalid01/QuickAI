# HexTechAI 🤖⚡

**HexTechAI** is a premium, full-stack AI-powered SaaS suite that aggregates content generation, image generation & manipulation, and document intelligence tools into a single, cohesive user experience. Built using React 19 (Vite), Express, PostgreSQL (Neon DB), and Clerk authentication, the platform coordinates multiple top-tier AI services including Gemini models, ClipDrop, and Cloudinary's AI engine.

---

## 🚀 Core Features

### ✍️ Content & Writing
* **AI Article Writer**: Generates long-form, customized articles using the `gemini-3-flash-preview` model.
* **AI Blog Title Generator**: Generates engaging, SEO-optimized headlines for web content based on user prompts.

### 🎨 Visual & Image Editing
* **Text-to-Image Generator**: Converts text descriptions into high-quality digital artwork via the ClipDrop API.
* **AI Background Remover**: Strips image backgrounds automatically using Cloudinary's AI-powered transformation engine.
* **AI Object Remover**: Erases selected objects from uploaded images using Cloudinary's Generative AI Remove (`gen_remove`) transformation.

### 📄 Smart Document Analysis
* **AI Resume Reviewer**: Parses text from PDF resumes (using `pdf-parse`) and returns constructive feedback, highlight strengths, and suggest improvements using the `gemini-2.0-flash` model.

### 👥 Social & Account Management
* **Community Creations Showcase**: An interactive feed where users can publish their AI-generated visuals, view other community members' submissions, and toggle likes.
* **User Dashboard**: Track history, view past generations, and check credits.
* **Tier & Credit Limitations**: Integrates role-based features (e.g. Free Tier limited to 10 generations vs. Unlimited Premium Tier) checked dynamically via Clerk user metadata.

---

## 🛠️ Technology Stack

### Frontend
Located in [client/](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/client) directory:
* **Framework**: React 19 (Vite)
* **Styling**: Tailwind CSS v4
* **Authentication**: Clerk SDK (`@clerk/react`)
* **Routing**: React Router DOM v7
* **API Handler**: Axios
* **UI Feedback & Rendering**: React Hot Toast, React Markdown, Lucide React
* **Configuration**: [client/package.json](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/client/package.json) | [client/vite.config.js](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/client/vite.config.js)

### Backend
Located in [server/](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/server) directory:
* **Runtime**: Node.js (Express)
* **Authentication**: Clerk Express Middleware (`@clerk/express`)
* **Database**: Neon Serverless PostgreSQL (`@neondatabase/serverless`)
* **Image Hosting & Cloud Processing**: Cloudinary SDK
* **Visual APIs**: ClipDrop API
* **AI SDK**: OpenAI Client (configured with Gemini API base url compatibility)
* **Upload Middleware**: Multer
* **PDF Parser**: `pdf-parse`
* **Configuration**: [server/package.json](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/server/package.json) | [server/server.js](file:///C:/Users/khalid/OneDrive/Desktop/HexTechAI/server/server.js)

---

## 📂 Project Structure

```text
HexTechAI/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Shared UI Components
│   │   ├── pages/              # App Pages (Home, Dashboard, WriteArticle, etc.)
│   │   ├── App.jsx             # React Routes & App Root
│   │   └── main.jsx            # DOM entrypoint
│   ├── package.json            # Frontend Dependencies
│   └── vite.config.js          # Vite configuration
├── server/                     # Express Backend
│   ├── configs/                # DB & Cloudinary Configuration
│   ├── controlers/             # Request controllers (AI processing, User info)
│   ├── middlewares/            # Clerk and Plan validation middlewares
│   ├── routes/                 # Express API Routers
│   ├── server.js               # Application Entry Point
│   └── package.json            # Backend Dependencies
└── README.md                   # Project Documentation
```

---

## 🔧 Getting Started & Setup

### Prerequisites
Make sure you have:
* **Node.js** (v18 or higher) and **npm** installed.
* A **Neon PostgreSQL** database instance.
* A **Clerk** account for authentication keys.
* A **Google Gemini API Key**.
* A **ClipDrop API Key** (for image generation).
* A **Cloudinary** account (for image upload & AI transforms).

---

### Backend Installation & Run (`server/`)

1. **Navigate to the server directory**:
   ```bash
   cd server
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the `server/` directory and populate it with your credentials:
   ```env
   PORT=3000
   DATABASE_URL=your_postgresql_neon_connection_string
   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   GEMINI_API_KEY=your_gemini_api_key
   CLIPDROP_API_KEY=your_clipdrop_api_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. **Start the development server**:
   ```bash
   npm run server
   ```

---

### Frontend Installation & Run (`client/`)

1. **Navigate to the client directory**:
   ```bash
   cd client
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the `client/` directory:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   VITE_BASE_URL=http://localhost:3000
   ```

4. **Start the frontend application**:
   ```bash
   npm run dev
   ```

---

## 🗄️ Database Schema

The application stores creation history and user engagement details in a PostgreSQL table named `creations`. Run the following SQL statement in your database console to create it:

```sql
CREATE TABLE creations (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    prompt TEXT NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'article', 'blog-title', 'image', 'resume-review'
    publish BOOLEAN DEFAULT FALSE,
    likes TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🚀 Deployment

Both `client/` and `server/` include `vercel.json` configurations ready for quick cloud hosting:
* **Client**: Easily deployed as a static React build using Vercel Frontend projects.
* **Server**: Configured to resolve routes using Vercel Serverless Functions.

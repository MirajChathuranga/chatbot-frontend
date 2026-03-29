# 📚 History Chatbot — Frontend

A React + Vite frontend for a RAG-based history textbook chatbot. Students can sign up, log in, and ask questions about their Grade 10 history textbook through a clean chat interface.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 19 (Vite) |
| Auth & Database Client | Supabase JS |
| HTTP Client | Axios |
| Hosting | Vercel |

---

## 📁 Project Structure

```
chatbot-frontend/
├── public/
├── src/
│   ├── main.jsx            # App entry point
│   ├── App.jsx             # Auth routing logic
│   ├── Login.jsx           # Login page
│   ├── Signup.jsx          # Signup page with name fields
│   ├── Chat.jsx            # Main chat interface
│   └── supabaseClient.js   # Supabase client instance
├── index.html
├── vite.config.js
├── package.json
├── .env                    # Environment variables (not committed)
└── .gitignore
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root of the project with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=https://your-backend.up.railway.app/api
```

### Where to get each value

| Variable | Where to Find |
|---|---|
| `VITE_SUPABASE_URL` | Supabase → Project Settings → Data API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API Keys → Publishable key |
| `VITE_API_URL` | Railway → your backend service → Settings → Domain + `/api` |

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

App runs on `http://localhost:5173`

---

## ✨ Features

- **Email/Password Authentication** via Supabase Auth
- **First name & last name** collected at signup — displayed as "Hello, John!"
- **Multiple chat sessions** — each user can have many independent chats
- **Auto-generated chat titles** — title is set from the first message automatically
- **Chat history** — previous messages load when reopening a chat
- **Delete chats** — remove any chat from the sidebar
- **Welcome screen** — shown when no chat is selected, with a prompt to start one
- **Forgot password** — built into the login page

---

## 🖥️ App Flow

```
Open App
   │
   ├── Not logged in
   │     ├── Login page  (email + password)
   │     └── Signup page (first name, last name, email, password)
   │
   └── Logged in
         └── Chat page
               ├── Sidebar — chat list + New Chat button + Logout
               ├── Welcome screen — shown when no chat is active
               └── Active chat — messages + input bar
```

---

## ☁️ Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import this repo
3. Set **Framework Preset** to `Vite`
4. Set **Output Directory** to `dist`
5. Go to **Environment Variables** and add all 3 `VITE_` variables
6. Click **Deploy**

### After Deploying

Go to **Supabase → Authentication → URL Configuration** and add your Vercel URL to **Redirect URLs**:

```
https://your-app.vercel.app/**
```

---

## 🔐 Authentication Notes

- Supabase sends a **confirmation email** after signup — students must verify before logging in
- First name and last name are stored in Supabase `user_metadata` — no extra database table needed
- Sessions persist across browser refreshes automatically

---

## 🔗 Related

- [Backend Repository](https://github.com/MirajChathuranga/chatbot-backend)
- [Live App](https://chatbot-frontend-rose-kappa.vercel.app/)
- [Supabase](https://supabase.com)
- [Vercel](https://vercel.com)

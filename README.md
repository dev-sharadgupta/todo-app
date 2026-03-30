# 📝 Todo App (React + Vite + Tailwind)

A simple and modern Todo application built with **React**, **Vite**, and **Tailwind CSS**.
This project demonstrates clean structure, local state management, and basic best practices.

---

## 🚀 Getting Started

### 1. Create the Project

```bash
npm create vite@latest my-todo -- --template react
cd my-todo
npm install
```

---

### 2. Install Tailwind CSS (Recommended)

```bash
npm install tailwindcss @tailwindcss/vite
```

#### Update `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss() // Add Tailwind plugin
  ],
})
```

---

### 3. Configure Tailwind

#### Update `src/index.css`

```css
@import "tailwindcss";
```

---

### 4. Install Icons (Optional)

```bash
npm install lucide-react
```

---

### 5. Replace App Component

Replace the contents of:

```
src/App.jsx
```

with the provided Todo App code.

> 💡 Tip: You can split the code into smaller components (e.g., `TodoItem`, `TodoList`, `Header`) for better structure.

---

### 6. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## ✨ Features

* ✅ Add, delete, and toggle todos
* 💾 Data persistence using `localStorage`
* ⚡ Fast development with Vite
* 🎨 Styled using Tailwind CSS
* ⌨️ Keyboard-friendly interactions
* 🧩 Component-based architecture

---

## 🛠 Tech Stack

* React
* Vite
* Tailwind CSS
* Lucide React (icons)

---

## 📌 Notes

* This project focuses on **clarity and simplicity**
* Uses **localStorage** for persistence (no backend)
* Designed with **basic best practices** in mind
* Easily extendable (add filters, backend, auth, etc.)

## 📄 License

This project is open-source and free to use.

---

## 🙌 Acknowledgements

Built as a learning project to practice modern React development with clean structure and tooling.

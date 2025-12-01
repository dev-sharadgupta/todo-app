/*
--------------------------------------------------------------------------------
README- step-by-step (also provided in the project README when you create it)
--------------------------------------------------------------------------------


1) Create the project (recommended: Vite + React)

npm create vite@latest my-todo -- --template react
cd my-todo
npm install


2) (Optional but recommended) Install Tailwind for styling

npm install tailwindcss @tailwindcss/vite

-- todo-app\vite.config.ts
import tailwindcss from '@tailwindcss/vite'  // Import Tailwind


export default defineConfig({
  plugins: [react(),
    tailwindcss(), // add tailwind here
  ],
})


-- todo-app\src\index.css
@import "tailwindcss";  /* import css */


-- install lucide-react icon library
npm install lucide-react

-- run command 
npm install


3) Replace src/App.jsx with the code in this file (or split into components if you prefer).


4) Run the dev server

npm run dev


--------------------------------------------------------------------------------
Notes
- This sample focuses on clarity and basic best practices: localStorage persistence, small components, keyboard accessibility.
*/

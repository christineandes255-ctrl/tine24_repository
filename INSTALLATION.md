# Step-by-Step Installation & Setup Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Download the Project](#download-the-project)
3. [Installation Methods](#installation-methods)
4. [Running the Application](#running-the-application)
5. [Verification Checklist](#verification-checklist)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

### 1. Node.js & npm
- **Required Version**: Node.js 18.17 or later
- **Download**: https://nodejs.org (LTS version recommended)
- **Verify Installation**:
  \`\`\`bash
  node --version
  npm --version
  \`\`\`
  You should see version numbers (e.g., `v20.10.0` and `10.2.5`)

### 2. Code Editor (Recommended: Visual Studio Code)
- **Download**: https://code.visualstudio.com
- **Optional but recommended**: Install VSCode extensions listed in `VSCODE_SETUP.md`

### 3. Git (Optional, for version control)
- **Download**: https://git-scm.com
- Helpful for managing code changes and collaboration

---

## Download the Project

### Option A: Download ZIP from v0
1. Click the **three dots (⋯)** in the top right of the preview
2. Select **"Download ZIP"**
3. Extract the ZIP file to your desired location
4. Open the folder in your code editor

### Option B: Clone from GitHub (if available)
\`\`\`bash
git clone [your-repo-url]
cd my-tasks
\`\`\`

### Option C: Manual Setup
Copy all project files into a new folder on your computer.

---

## Installation Methods

### Method 1: Using shadcn CLI (Recommended for New Projects)

This method scaffolds a fresh Next.js project and installs all components:

\`\`\`bash
# Run the shadcn CLI
npx shadcn-cli@latest init my-tasks

# Follow the prompts (use these settings):
# - TypeScript: Yes
# - Tailwind CSS: Yes (v4)
# - Install dependencies: Yes
# - Preferred style: New York
# - Default color: Slate

# Navigate to your project
cd my-tasks

# Copy the provided files into this new project
# (copy app/, components/, public/ folders)

# Install remaining dependencies if needed
npm install
\`\`\`

---

### Method 2: Direct Installation (Fastest)

This is the quickest method if you already have the project files:

#### Step 1: Navigate to Project Directory
\`\`\`bash
cd path/to/my-tasks
\`\`\`
Replace `path/to/my-tasks` with your actual project location.

#### Step 2: Install Dependencies
\`\`\`bash
npm install
\`\`\`

This command reads the `package.json` file and installs all required packages:
- Next.js 16 (React framework)
- React 19.2 (UI library)
- Tailwind CSS v4 (styling)
- shadcn/ui components
- Lucide React (icons)
- And 30+ other supporting libraries

**Wait time**: This may take 2-5 minutes depending on your internet connection.

#### Step 3: Verify Installation
\`\`\`bash
npm list next react tailwindcss
\`\`\`

You should see output like:
\`\`\`
my-tasks@0.1.0
├── next@16.0.0
├── react@19.2.0
└── tailwindcss@4.1.9
\`\`\`

---

## Running the Application

### Start Development Server

#### Step 1: Run the Dev Command
\`\`\`bash
npm run dev
\`\`\`

#### Step 2: Wait for Startup
You should see output similar to:
\`\`\`
  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Ready in 2.1s
\`\`\`

#### Step 3: Open in Browser
- **Automatic**: Your default browser may open automatically
- **Manual**: Open your browser and go to: `http://localhost:3000`

### Stop the Server
Press `Ctrl+C` in the terminal (Windows/Linux) or `Cmd+C` (Mac)

---

## Available Commands

Once the project is installed, you can use these commands:

### Development
\`\`\`bash
npm run dev
\`\`\`
- Starts development server with hot reload
- Auto-refreshes when you save code changes
- Best for active development

### Build for Production
\`\`\`bash
npm run build
\`\`\`
- Optimizes and compiles code for deployment
- Creates `.next` folder with production build
- Takes 1-2 minutes

### Start Production Server
\`\`\`bash
npm start
\`\`\`
- Runs the built application (must run `npm run build` first)
- Simulates production environment locally
- Better performance than dev mode

### Run Linter
\`\`\`bash
npm run lint
\`\`\`
- Checks code for errors and best practices
- Fixes some issues automatically
- Optional but recommended

---

## Application Features

Once running, you'll see a professional task management dashboard with:

- **Sidebar Navigation**: Categories (All, Work, Personal, Study, Urgent)
- **Header with Profile**: Shows task statistics
- **Search Bar**: Find tasks by title or description
- **Task Cards**: Display task details with due dates and status
- **Add Task Button**: Floating action button for quick task creation
- **Task Modal**: Form for adding/editing tasks
- **Responsive Design**: Works on desktop, tablet, and mobile

### Try These Actions:
1. Click the **+ Add Task** button
2. Enter a task title (e.g., "Complete project")
3. Add description, due date, and category
4. Click **Save Task**
5. View your task in the main grid
6. Click the **checkmark** to mark as complete
7. Click **trash icon** to delete
8. Use **sidebar** to filter by category
9. Use **search bar** to find specific tasks

---

## Verification Checklist

After installation, verify everything works:

- [ ] `npm install` completed without errors
- [ ] Development server runs with `npm run dev`
- [ ] Application opens at `http://localhost:3000`
- [ ] Dashboard loads with proper styling (blue/orange colors)
- [ ] Sidebar categories are visible
- [ ] Can add a new task
- [ ] Can mark tasks as complete
- [ ] Can delete tasks
- [ ] Can search for tasks
- [ ] Can filter by category
- [ ] Responsive on mobile (resize browser window)

If all items are checked, your setup is complete!

---

## Troubleshooting

### Issue: "npm command not found"
**Solution**: Node.js not installed. Download and install from https://nodejs.org

### Issue: Port 3000 already in use
**Solution**: Run on a different port:
\`\`\`bash
npm run dev -- -p 3001
\`\`\`
Then open `http://localhost:3001`

### Issue: Module not found errors
**Solution**: Reinstall dependencies:
\`\`\`bash
rm -rf node_modules
npm install
\`\`\`

### Issue: CSS/Tailwind styles not showing
**Solution**: Clear build cache:
\`\`\`bash
rm -rf .next
npm run dev
\`\`\`

### Issue: Changes not reflecting in browser
**Solution**: 
- Restart dev server: `Ctrl+C` then `npm run dev`
- Hard refresh browser: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Check browser console for errors (F12)

### Issue: "TypeError: Cannot read property of undefined"
**Solution**:
- Check browser console for error location
- Ensure all files are in correct folders
- Run `npm run build` to check for build errors

### Issue: Very slow performance
**Solution**:
- Close unused browser tabs
- Disable VSCode extensions (check VSCODE_SETUP.md)
- Ensure `node_modules` folder exists (run `npm install`)
- Restart the development server

### Issue: Build fails during `npm run build`
**Solution**:
\`\`\`bash
# Clear build cache
rm -rf .next

# Try building again
npm run build

# If still fails, check for TypeScript errors
npx tsc --noEmit
\`\`\`

---

## Next Steps After Setup

### 1. Explore the Codebase
- **app/page.tsx**: Main dashboard component
- **app/layout.tsx**: Root layout and metadata
- **components/**: Reusable components (header, sidebar, task-card, etc.)
- **app/globals.css**: Tailwind CSS configuration and theme

### 2. Customize the App
- Change colors in `app/globals.css` (design tokens section)
- Edit categories in `app/page.tsx` (CATEGORIES array)
- Add new features (notifications, recurring tasks, dark mode, etc.)

### 3. Deploy to Production
- **Vercel** (Recommended): Free hosting, built for Next.js
  - Push code to GitHub
  - Connect GitHub repo to Vercel
  - Auto-deploys on every push
- **Netlify**: Alternative free hosting
- **Self-hosting**: Deploy to any Node.js server

### 4. Add Database (Optional)
- Use Supabase for cloud database
- Add user authentication
- Enable multi-device sync
- Store tasks on server instead of localStorage

---

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **React Docs**: https://react.dev
- **shadcn/ui Components**: https://ui.shadcn.com
- **VSCode Setup Guide**: See `VSCODE_SETUP.md`

---

## Contact

For questions or issues:
- Email: andeschristeine1224@gmail.com
- Project: My Tasks - To-Do List Application

---

**Happy task managing! 🚀**

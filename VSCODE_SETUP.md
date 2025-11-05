# VSCode Setup Guide for My Tasks

This guide will help you configure Visual Studio Code for optimal development experience with this Next.js to-do list application.

## Prerequisites

- **VS Code**: Version 1.84 or later ([Download](https://code.visualstudio.com))
- **Node.js**: Version 18.17 or later ([Download](https://nodejs.org))
- **npm** or **pnpm**: Comes with Node.js

## Recommended Extensions

### Core Development Extensions

#### 1. **ES7+ React/Redux/React-Native snippets**
- **Publisher**: dsznajder.es7-react-js-snippets
- **Why**: Provides React and JavaScript ES7+ code snippets for faster development
- **Key Snippets**: 
  - `rfc` - React Functional Component
  - `usestate` - useState hook
  - `useeffect` - useEffect hook

#### 2. **TypeScript Vue Plugin (Volar)**
- **Publisher**: Vue
- **Extension**: Volar
- **Why**: While this project doesn't use Vue, Volar provides excellent TypeScript support in JSX/TSX files
- **Alternative**: Built-in TypeScript support is also excellent

#### 3. **Tailwind CSS IntelliSense**
- **Publisher**: Tailwind Labs
- **Extension**: Tailwind CSS IntelliSense
- **Features**:
  - Autocomplete suggestions for Tailwind classes
  - Hover preview of CSS values
  - Linting for unused/duplicate classes
  - Color picker integration
- **Essential**: Yes, highly recommended for Tailwind development

#### 4. **PostCSS Language Support**
- **Publisher**: csstools.postcss
- **Why**: Provides syntax highlighting for PostCSS used in globals.css
- **Note**: Optional but helpful for CSS file organization

#### 5. **Prettier - Code formatter**
- **Publisher**: Prettier
- **Extension**: prettier-vscode
- **Why**: Automatically formats code on save for consistency
- **Benefit**: Removes formatting debates and keeps codebase clean

#### 6. **ESLint**
- **Publisher**: Microsoft
- **Extension**: ESLint
- **Why**: Real-time JavaScript/TypeScript linting
- **Catches**: Unused variables, common errors, best practice violations

#### 7. **Next.js snippets**
- **Publisher**: PulkitJain96
- **Extension**: Next.js Snippets
- **Snippets**:
  - `napi` - API route
  - `npage` - Next.js page
  - `nlayout` - Next.js layout
- **Note**: Optional but speeds up Next.js development

#### 8. **Markdown All in One**
- **Publisher**: yzhang.markdown-all-in-one
- **Why**: Better README and documentation editing experience
- **Features**: Syntax highlighting, preview, table formatting

### Productivity Extensions

#### 9. **GitLens**
- **Publisher**: GitKraken
- **Extension**: GitLens
- **Features**: 
  - See git blame inline
  - View git history
  - Branch management
- **Why**: Makes git workflow more visual and accessible

#### 10. **Thunder Client** (Optional)
- **Publisher**: Ranga Vadhineni
- **Why**: API testing directly in VS Code
- **Alternative**: Use Postman or REST Client

#### 11. **Code Spell Checker**
- **Publisher**: Street Side Software
- **Extension**: Code Spell Checker
- **Why**: Catches typos in comments and documentation

## Settings Configuration

Add these settings to your `.vscode/settings.json` for optimal development:

\`\`\`json
{
  // Editor settings
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  
  // Formatting options
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.trimAutoWhitespace": true,
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  
  // TypeScript settings
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  
  // File associations
  "files.associations": {
    "*.css": "tailwindcss"
  },
  
  // Exclude patterns
  "files.exclude": {
    "**/node_modules": true,
    "**/.next": true,
    "**/dist": true,
    "**/.env.local": true
  },
  
  // Tailwind CSS settings
  "tailwindCSS.experimental.classRegex": [
    ["cva\$$([^)]*)\$$", "(?:'|\"|\\`|{)([^']*)(?:'|\"|\\`|})"]
  ]
}
\`\`\`

### Create the settings file:
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type "Preferences: Open Workspace Settings (JSON)"
3. Paste the configuration above

## Keyboard Shortcuts (Custom Recommendations)

These are optional but boost productivity:

\`\`\`json
// In .vscode/keybindings.json
[
  {
    "key": "ctrl+shift+f",
    "command": "editor.action.formatDocument"
  },
  {
    "key": "alt+up",
    "command": "editor.action.moveLinesUpAction"
  },
  {
    "key": "alt+down",
    "command": "editor.action.moveLinesDownAction"
  }
]
\`\`\`

Access keybindings via `Preferences: Open Keyboard Shortcuts (JSON)`

## Theme & UI Recommendations

### Color Themes
- **Dracula Official**: Dark theme, excellent syntax highlighting
- **One Dark Pro**: Popular dark theme, similar to Atom
- **Nord**: Cool, organized colors
- **Catppuccin**: Modern pastel theme

### Font Recommendations
- **Fira Code**: Modern monospace with ligatures
- **JetBrains Mono**: Professional, highly readable
- **Cascadia Code**: Microsoft's modern font
- **Geist Mono**: Vercel's font (matches this project)

Add to settings.json:
\`\`\`json
{
  "editor.fontFamily": "Fira Code, monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 13,
  "editor.lineHeight": 1.6
}
\`\`\`

## Workspace Configuration

Create a `.vscode/workspace.json` file in your project:

\`\`\`json
{
  "folders": [
    {
      "path": "."
    }
  ],
  "extensions": {
    "recommendations": [
      "dsznajder.es7-react-js-snippets",
      "tailwindlabs.tailwind-css-intellisense",
      "esbenp.prettier-vscode",
      "dbaeumer.vscode-eslint",
      "eamodio.gitlens",
      "yzhang.markdown-all-in-one"
    ]
  }
}
\`\`\`

### Install Recommended Extensions
1. Open VS Code command palette: `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type "Extensions: Show Recommended Extensions"
3. Click "Install Workspace Recommended Extensions"

## Debugging Next.js in VS Code

### Setup Debug Configuration

Create `.vscode/launch.json`:

\`\`\`json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js Full Stack",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/.bin/next",
      "args": ["dev"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "name": "Next.js Browser",
      "type": "chrome",
      "request": "attach",
      "port": 9222,
      "pathMapping": {
        "/": "${workspaceFolder}/",
        "/_next/": "${workspaceFolder}/.next/"
      }
    }
  ]
}
\`\`\`

### Launch Debugger
1. Press `F5` or go to Run > Start Debugging
2. Select "Next.js Full Stack"
3. Set breakpoints by clicking in the gutter next to line numbers
4. Refresh the browser to hit breakpoints

## Running Tasks

### Create `.vscode/tasks.json`:

\`\`\`json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "npm: dev",
      "type": "npm",
      "script": "dev",
      "isBackground": true,
      "problemMatcher": {
        "pattern": {
          "regexp": "^.*$",
          "file": 1,
          "location": 2,
          "message": 3
        },
        "background": {
          "activeOnStart": true,
          "beginsPattern": "^.*\\bcompiling\\b",
          "endsPattern": "^.*\\bready\\b"
        }
      }
    },
    {
      "label": "npm: build",
      "type": "npm",
      "script": "build",
      "group": {
        "kind": "build",
        "isDefault": true
      }
    }
  ]
}
\`\`\`

Run tasks via `Ctrl+Shift+B` (Windows/Linux) or `Cmd+Shift+B` (Mac)

## Git Workflow in VS Code

### Using Source Control Tab
1. **Stage Changes**: Click `+` next to files in the Source Control panel
2. **Commit**: Enter commit message and press `Ctrl+Enter`
3. **Push**: Click push icon or use Source Control > Push
4. **Pull**: Click pull icon to fetch latest changes

### Key Git Commands
- `Ctrl+Shift+P` → "Git: Sync" - Pull and push
- `Ctrl+Shift+P` → "Git: Create Branch" - New feature branch
- `Ctrl+Shift+P` → "Git: Checkout to..." - Switch branches

## Performance Tips

1. **Disable Heavy Extensions**: Some extensions can slow down VS Code
   - Use "Developer: Show Running Extensions" to check
   - Disable extensions you don't use regularly

2. **Search Optimization**:
   - Exclude `node_modules`, `.next`, and `dist` from search
   - Already configured in settings above

3. **TypeScript Performance**:
   - Enable "typescript.tsserver.trace": "verbose" to debug issues
   - Reload TypeScript server: `Ctrl+Shift+P` → "TypeScript: Restart TS server"

4. **File Watching**:
   - VS Code watches files for changes
   - Large projects might hit file watcher limits
   - Increase limit if needed: `"files.watcherExclude": {"**/node_modules/**": true}`

## Troubleshooting

### Extensions Not Working
- **Solution**: Restart VS Code (`Ctrl+Shift+P` → "Developer: Reload Window")

### Prettier Not Formatting
- **Check**: Default formatter is set to Prettier
- **Fix**: `Ctrl+Shift+P` → "Format Document With..."

### TypeScript Errors Not Showing
- **Check**: ESLint extension is enabled
- **Fix**: Reload TypeScript server via command palette

### Tailwind Classes Not Showing Autocomplete
- **Solution**: Update Tailwind CSS IntelliSense to latest version
- **Verify**: Tailwind CSS language support is enabled

### Port 3000 Already in Use
- Change port in dev script: `"dev": "next dev -p 3001"`

## Additional Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS Documentation**: https://tailwindcss.com/docs
- **VS Code Tips & Tricks**: https://code.visualstudio.com/docs/getstarted/tips-and-tricks
- **TypeScript in VS Code**: https://code.visualstudio.com/docs/languages/typescript

## Quick Start Checklist

- [ ] Install VS Code
- [ ] Install recommended extensions from workspace
- [ ] Add `.vscode/settings.json` configuration
- [ ] Set up debugging with `.vscode/launch.json`
- [ ] Configure formatter (Prettier) on save
- [ ] Choose preferred theme and font
- [ ] Run `npm run dev` and start developing!

---

Happy coding! This configuration will give you a professional, efficient Next.js development environment.

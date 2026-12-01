# Next Task App

A small task manager: add, complete, delete and filter tasks. Tasks are saved in your browser.
Built with the Next.js App Router, React and TypeScript.

## Requirements
- Node.js 20.9 or newer
- VS Code

## Run it
1. Unzip, then in VS Code choose **File > Open Folder** and pick `next-task-app`.
2. Open the terminal (**Terminal > New Terminal**).
3. Run `npm install` (needed once).
4. Run `npm run dev` and open http://localhost:3000.

## Debug
Stop any running dev server, then press **F5**. Chrome is needed for browser debugging.
Set breakpoints in any `.tsx` file.

## Files
- `app/page.tsx`: home page
- `app/TaskList.tsx`: task UI and state
- `app/layout.tsx`: shared page layout
- `app/globals.css`: styles
- `lib/tasks.ts`: task types and helper functions
- `.vscode/`: debug, task and editor settings

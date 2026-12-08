# Local setup on Windows

1. Extract the downloaded folder to a short path such as `C:\Projects\ordermind`.
2. Open VS Code or Antigravity.
3. Choose **File → Open Folder** and select the `ordermind-starter` folder (the one containing `package.json`). You may rename it to `ordermind` before opening.
4. Open Terminal → New Terminal and run:

```powershell
node -v
npm -v
git --version
npm install
Copy-Item .env.example .env.local
npm run dev
```

5. Open `http://localhost:3000` in a browser.
6. When `npm install` completes, keep the generated `package-lock.json` in the repository. Commit it so CI can use `npm ci`.
7. Do not add real keys to `AGENTS.md`, source files, screenshots, or GitHub. Add them only to `.env.local` and Vercel Environment Variables.

The initial dashboard is a UI starter with illustrative numbers. The API and calculation modules are starter functionality; the remaining product modules are listed in `PROJECT_PLAN.md`.

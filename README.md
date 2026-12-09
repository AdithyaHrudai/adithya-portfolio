# Adithya Hrudai | Portfolio

Live website: https://adithya-hrudai-portfolio.onrender.com

Render dashboard: https://dashboard.render.com/static/srv-dccp0h7lot8c739ove60

Deployed from the main branch of AdithyaHrudai/adithya-portfolio.

A single-page React portfolio built with Vite. It includes three project case studies, the StockSense AI paper, experience, education and contact details.

## Deploy to Render

Connect this repository to a Render Static Site on the Hobby workspace plan. The repository includes a render.yaml Blueprint for the same setup.

Use the main branch, build command npm ci && npm run build, and publish directory dist. Automatic deploys run after each push to main. The application needs no environment variables, API keys, database or server.

Keep paid resources disabled and do not add a payment method for this project. Static sites use the workspace's included bandwidth and build minutes. Review Render's current usage limits in the workspace dashboard.

## Future updates

Edit src.jsx for your introduction, project descriptions, education and experience. Edit styles.css for the theme and layout. Edit resume.js only when replacing the Drive file with a different file ID.

Commit and push changes to main. Render builds and publishes the new version automatically. Check the deployment log before sharing the live URL.

The resume PDF is stored on Google Drive. Set its general access to Anyone with the link with the Viewer role, with downloads enabled, so recruiters can open it without signing in.

## Run locally

Use Node.js 22.12 or later on the 22.x line, or Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Run `npm run build` followed by `npm run preview` to inspect the production build.

## Update the résumé

Both résumé links use the same Google Drive PDF. In Drive, set general access to **Anyone with the link** with the **Viewer** role and allow downloading. Check both actions while signed out. Google may show a confirmation before a download.

To keep the links unchanged, upload a new version through **Manage versions** on the existing Drive file. If you use a new file, update its ID and view URL in `resume.js` and redeploy. Only upload a copy with the phone number and telephone hyperlink removed.

## Project files

- `src.jsx` contains the portfolio content and navigation.
- `Knot.jsx` renders the animated trefoil and respects reduced-motion preferences.
- `styles.css` defines the responsive layouts and both themes.
- `public/` contains the project artwork, favicon and published paper.
- `vercel.json` specifies the production build and response headers.

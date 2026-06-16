Deploying to Vercel (SSR with serverless function)

This project uses TanStack Start + Vite and includes an SSR entry in `src/server.ts`.
To run SSR on Vercel we add a serverless API route that forwards incoming requests to the app's `fetch` handler.

Files added for Vercel
- `api/ssr.ts` — Node serverless handler that forwards requests to `src/server`'s `fetch`.
- `vercel.json` — Vercel config routing all requests to the `api/ssr` function and building static assets.

Steps to deploy
1. Ensure repository is committed and pushed to a Git provider (GitHub recommended).
2. Sign in to Vercel and create a new project from your repo.
3. In Vercel project settings, set the Root Directory to the repository root (the default).
4. Vercel will use `vercel.json` build settings: it will build static assets and create a serverless function from `api/ssr.ts`.
5. Deploy. Vercel will run the serverless function to handle SSR and serve built assets for static files.

Notes and troubleshooting
- If you use any Node-specific polyfills at build-time, prefer adding them in `package.json` or using Vercel's official Node runtime.
- Large binary responses should stream to avoid large memory usage in serverless environments.
- If your app expects advanced edge features, consider Vercel Edge Functions; this setup uses Node serverless functions for compatibility.

If you want, I can:
- Add environment variable instructions (if your app needs secrets),
- Convert the handler to an Edge function (if you prefer lower latency), or
- Create a GitHub Actions workflow that triggers Vercel deployments.

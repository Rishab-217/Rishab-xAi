# Vercel Deployment Guide for RehabX AI

Follow these steps to deploy your Next.js application to Vercel.

## 1. Prepare Your Repository
- Ensure your code is pushed to a Git provider (GitHub, GitLab, or Bitbucket).
- The `.env.local` file is ignored by Git, so you'll need to add these variables in V  ercel.

## 2. Deploy to Vercel
1.  **Login to Vercel**: Go to [vercel.com](https://vercel.com) and log in.
2.  **Import Project**: Click **"Add New"** > **"Project"** and import your `For-Rishabh` repository.
3.  **Configure Framework**: Vercel will automatically detect **Next.js**.
4.  **Add Environment Variables**: Under the "Environment Variables" section, add the following:
    -   `MONGODB_URI`: Your MongoDB connection string (e.g., `mongodb+srv://...`).
    -   `OPENROUTER_API_KEY`: Your OpenRouter API key (previously `GEMINI_API_KEY`).
5.  **Deploy**: Click **"Deploy"**.

## 3. Post-Deployment Verification
-   Once deployed, click on the provided URL.
-   Test the **Chat Response** to ensure the AI and Database connections are working.
-   Check the **Login/Signup** flow and **Chat History** isolation.

## Troubleshooting
- **API 500 Error**: Ensure your OpenRouter key has a balance and the `MONGODB_URI` allows access from all IP addresses (`0.0.0.0/0` in MongoDB Atlas).
- **Build Errors**: Run `npm run build` locally to catch any TypeScript or ESLint errors before pushing.

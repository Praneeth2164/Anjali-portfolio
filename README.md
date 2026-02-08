# Renuka Bhargavi — Portfolio

Static portfolio site. Deploy to Vercel with either method below.

## Deploy with Vercel

### Option A: Vercel CLI (quick)

1. Install and log in (one-time):
   ```bash
   npm i -g vercel
   vercel login
   ```
2. From this folder, deploy:
   ```bash
   vercel
   ```
3. Follow prompts (link to existing project or create new one). Your live URL will be printed (e.g. `https://anjali-portfolio-xxx.vercel.app`).
4. To deploy to production:
   ```bash
   vercel --prod
   ```

### Option B: Vercel website (Git)

1. Push this project to GitHub (create a repo and push).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your GitHub repo. Leave **Build Command** and **Output Directory** empty (static site).
4. Click **Deploy**. Vercel will give you a URL and auto-deploy on every push.

Your portfolio will be live at the URL Vercel provides.

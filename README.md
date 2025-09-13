# Sealoft Website (Minimal Next.js + Tailwind)

This is a small ready-to-deploy project for Sealoft.

## What this is for
- A simple website showing your products with *Order via WhatsApp* buttons.
- No coding required to deploy (you can do everything through the web).

## Simple non-technical steps to get this live (no terminal)

1. **Download** the zip file from the assistant.
2. **Unzip / Extract** the folder on your computer (double click the file and extract).
3. Go to **github.com** and create a free account if you don't have one.
4. On GitHub, click **+ → New repository**. Name it `sealoft-website` and click **Create repository**.
5. On the new repo page, click **Add file → Upload files**. Drag the *contents* of the extracted folder (all files and folders) into the browser area and click **Commit changes**.
6. Go to **vercel.com** and create a free account. Connect your GitHub account when asked.
7. In Vercel, click **New Project → Import Git Repository** and choose the `sealoft-website` repo you just uploaded. Click **Deploy**.
8. After deploy, open the provided URL (example: `https://sealoft-website.vercel.app`). Test the **Order via WhatsApp** buttons.

## How to change your WhatsApp number (no code skills)
1. Open your GitHub repository in the browser.
2. Click the file `app/page.jsx` to open it.
3. Click the pencil icon (Edit this file). Find the line that says:

   `const whatsappNumber = '94712345678'`

4. Replace `94712345678` with your number (no +, no spaces). Example: `94771234567`.
5. Scroll down and click **Commit changes**.
6. Vercel will automatically redeploy your site with the updated number.

## How to replace product images
1. In the GitHub repo, open the `public/` folder.
2. Click **Add file → Upload files** and upload your real product images (e.g., abaya.jpg).
3. Use the same filenames (or edit `app/page.jsx` to match your filenames).
4. Commit changes — Vercel will redeploy.

---
If you want, I can also add a floating WhatsApp button or prepare step-by-step screenshots. Let me know which you prefer.

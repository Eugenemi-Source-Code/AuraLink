# Welcome to AuraLink 🚀

Thank you for purchasing the AuraLink Creator Hub Template! This template is designed to give you a stunning, premium link-in-bio page without needing to know complex coding. 

We've made customization as easy as editing a single text file. Follow these simple steps to get your page live in under 5 minutes.

---

## 📁 What's Included

- `index.html`: The main structure of your page.
- `style.css`: The premium design, colors, and animations.
- `app.js`: The engine that makes your page work.
- `config.js`: **The only file you need to edit!**

---

## 🎨 Step 1: Customize Your Content

You do not need to edit any HTML or CSS (unless you want to!). All your personal information is stored in the `config.js` file.

1. Open `config.js` in any text editor (Notepad, TextEdit, VS Code, etc.).
2. You will see a `CONFIG` object that looks like this:
   ```javascript
   const CONFIG = {
     profile: {
       name: "Your Name",
       title: "Your Title",
       bio: "A short bio about you.",
       avatarUrl: "URL_TO_YOUR_IMAGE"
     },
     // ...
   ```
3. Update the text inside the quotes `""` with your own information.
4. Add your social media links and your main content links. 
5. Save the file.

---

## 👀 Step 2: Preview Your Page

To see what your page looks like:
1. Simply double-click the `index.html` file in this folder.
2. It will open in your default web browser (Chrome, Safari, etc.).
3. If you make changes to `config.js`, just save the file and refresh your browser to see the updates!

---

## 🚀 Step 3: Publish Your Page (For Free!)

Once you are happy with how your page looks, it's time to put it on the internet. Because AuraLink is a lightweight template, you can host it entirely for free!

**The easiest method (Vercel or Netlify):**
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the entire `AuraLink` folder directly onto the webpage.
3. Netlify will instantly upload your files and give you a live URL (e.g., `https://your-name.netlify.app`).
4. Copy that link and paste it into your Instagram, Twitter, and TikTok bio!

**Advanced (GitHub Pages):**
If you have a GitHub account, you can create a repository, upload these files, and turn on GitHub Pages in the repository settings to get a `your-username.github.io` link.

---

## 👗 Optional: Changing Colors

If you want to change the neon glowing colors in the background, you can open `style.css` and find the `:root` section at the very top:

```css
:root {
    --accent-1: #8b5cf6; /* Change this hex code! */
    --accent-2: #ec4899; /* Change this hex code! */
    --accent-3: #3b82f6; /* Change this hex code! */
}
```
Replace the hex codes with your brand colors to instantly change the vibe of the entire page.

Enjoy your new premium Creator Hub!

# 🚀 DEPLOYMENT GUIDE - Girls Who Code Website

## ✅ YOUR WEBSITE IS READY TO DEPLOY!

This folder contains a complete, standalone website that works WITHOUT Ghost CMS.
All files are pure HTML/CSS/JS and can be deployed anywhere for FREE.

---

## 📁 FILES IN THIS FOLDER:

```
deploy-ready/
├── index.html          (Homepage)
├── about.html          (About Us page)
├── programs.html       (Programs page)
├── get-involved.html   (Get Involved page)
├── donate.html         (Donate page)
└── DEPLOY-GUIDE.md     (This file)
```

---

## 🌐 OPTION 1: NETLIFY (EASIEST - RECOMMENDED)

### Step-by-Step:

1. **Go to** https://www.netlify.com/
2. **Click** "Sign up" (use GitHub, GitLab, or email - FREE)
3. **After login**, click "Add new site" → "Deploy manually"
4. **Drag and drop** the entire `deploy-ready` folder into the upload area
5. **Wait 30 seconds** - Your site is LIVE!
6. **You'll get a URL** like: `https://your-site-name.netlify.app`

### To Use Custom Domain (Optional):
- Go to Site settings → Domain management
- Add your custom domain
- Follow DNS instructions

### ✅ DONE! Your site is live and FREE forever!

---

## 🌐 OPTION 2: VERCEL

### Step-by-Step:

1. **Go to** https://vercel.com/
2. **Click** "Sign Up" (use GitHub, GitLab, or email - FREE)
3. **Click** "Add New" → "Project"
4. **Click** "Deploy" without Git
5. **Drag and drop** the `deploy-ready` folder
6. **Click** "Deploy"
7. **Your site is LIVE!** You'll get a URL like: `https://your-site.vercel.app`

---

## 🌐 OPTION 3: GITHUB PAGES

### Step-by-Step:

1. **Create GitHub account** (if you don't have one): https://github.com/
2. **Create new repository**:
   - Click "+" → "New repository"
   - Name it: `girls-who-code-website`
   - Make it Public
   - Click "Create repository"

3. **Upload files**:
   - Click "uploading an existing file"
   - Drag all files from `deploy-ready` folder
   - Click "Commit changes"

4. **Enable GitHub Pages**:
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Select "main" branch
   - Click "Save"

5. **Your site is LIVE!** 
   - URL: `https://your-username.github.io/girls-who-code-website/`

---

## 🌐 OPTION 4: RENDER

### Step-by-Step:

1. **Go to** https://render.com/
2. **Sign up** (FREE)
3. **Click** "New" → "Static Site"
4. **Connect** your GitHub repo OR upload files
5. **Deploy** - Your site is LIVE!

---

## 📝 IMPORTANT NOTES:

### ✅ What Works:
- All pages are fully functional
- All CSS is embedded
- All JavaScript works
- Responsive design
- No server needed
- No database needed
- 100% static HTML

### ⚠️ What Doesn't Work (Because it's static):
- Blog posts (you'd need Ghost CMS for that)
- Form submissions (emails won't actually send)
- User authentication
- Database features

### 💡 To Make Forms Work:
You can add free form services:
- **Formspree**: https://formspree.io/ (FREE)
- **Netlify Forms**: Built-in if using Netlify
- **Google Forms**: Embed Google Forms

---

## 🎨 CUSTOMIZATION:

### To Change Colors:
Open any HTML file and find the `<style>` section at the top.
Look for:
```css
:root {
    --teal: #1a7a72;
    --teal-light: #00b4a0;
    --navy: #0d2e4e;
    --peach: #f0a070;
    --yellow: #ffc857;
}
```
Change these hex codes to your preferred colors.

### To Change Text:
Open the HTML files and edit the text directly.

### To Add Images:
1. Create an `images` folder in `deploy-ready`
2. Add your images there
3. In HTML, replace placeholders with:
   ```html
   <img src="images/your-image.jpg" alt="Description">
   ```

---

## 🔧 TESTING LOCALLY:

### Option 1: Double-click `index.html`
- Opens in your browser
- Works for basic testing

### Option 2: Use Live Server (Better)
1. Install VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"
4. Auto-refreshes when you make changes

---

## 📊 ANALYTICS (Optional):

### Add Google Analytics:
1. Get tracking code from Google Analytics
2. Add before `</head>` in each HTML file:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-ID');
</script>
```

---

## 🆘 TROUBLESHOOTING:

### Links not working?
- Make sure all files are in the same folder
- Check file names match exactly (case-sensitive)

### Styles not showing?
- Each HTML file has embedded CSS
- No external CSS file needed

### Forms not submitting?
- Static HTML can't send emails
- Use Formspree or Netlify Forms (see above)

---

## 🎉 RECOMMENDED: NETLIFY

**Why Netlify?**
- ✅ Easiest deployment (drag & drop)
- ✅ Free SSL certificate (HTTPS)
- ✅ Free custom domain support
- ✅ Built-in form handling
- ✅ Automatic deployments
- ✅ No credit card required
- ✅ Generous free tier

**Deployment Time: 2 MINUTES**

---

## 📞 NEED HELP?

If you get stuck:
1. Check file names are correct
2. Make sure all files are uploaded
3. Try opening `index.html` locally first
4. Check browser console for errors (F12)

---

## ✅ CHECKLIST BEFORE DEPLOYING:

- [ ] All 5 HTML files are in the folder
- [ ] Tested `index.html` by opening it locally
- [ ] Checked all links work
- [ ] Customized text/colors if needed
- [ ] Chose hosting platform (Netlify recommended)
- [ ] Ready to deploy!

---

## 🚀 QUICK START (NETLIFY):

1. Go to https://app.netlify.com/drop
2. Drag the `deploy-ready` folder
3. DONE! Your site is live!

**That's it! Your website is ready to go live in 2 minutes!** 🎉

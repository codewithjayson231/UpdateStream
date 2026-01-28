# 🚀 UpdateStream - GitHub Pages Deployment Guide

Deploy your UpdateStream website to GitHub Pages in under 5 minutes!

## Step 1: Prepare Your Repository

```bash
# Navigate to the updatestream folder
cd updatestream

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial UpdateStream deployment"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `updatestream` (or any name you prefer)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)

## Step 3: Connect and Push

```bash
# Replace 'yourusername' with your GitHub username
git remote add origin https://github.com/yourusername/updatestream.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**

## Step 5: Wait for Deployment

- GitHub will build and deploy your site (takes 1-3 minutes)
- Your site will be live at: `https://yourusername.github.io/updatestream/`

## Step 6: Customize Your Site

### Update Site URLs

Find and replace in ALL HTML files:
- `https://yourusername.github.io/updatestream/` → Your actual URL

### Configure Newsletter Forms

1. Sign up at [Formspree.io](https://formspree.io) (free)
2. Create a new form
3. Replace `YOUR_FORM_ID` in:
   - `index.html`
   - `newsletter/index.html`
   - `contact/index.html`

### Add Google AdSense

1. Sign up for [Google AdSense](https://adsense.google.com)
2. Get your ad code
3. Replace ad placeholders in HTML files

### Update X (Twitter) Feed

In `index.html`, find and update:
```html
<a class="twitter-timeline" 
   href="https://twitter.com/YOUR_USERNAME?ref_src=twsrc%5Etfw">
```

## Publishing New Articles

### Method 1: Direct HTML

1. Copy `article/ai-breakthrough-human-level-reasoning.html`
2. Rename to your article slug: `article/your-article-slug.html`
3. Update content, meta tags, and Schema.org data
4. Add to `js/main.js` newsData array:

```javascript
{
    id: 7,
    title: "Your Article Title",
    excerpt: "Your excerpt...",
    date: "2026-01-29",
    category: "Technology",
    slug: "your-article-slug",
    tags: ["Tag1", "Tag2"]
}
```

5. Commit and push:
```bash
git add .
git commit -m "Add new article: Your Title"
git push
```

### Method 2: Quick Update Workflow

```bash
# 1. Edit files locally
# 2. Test in browser (open index.html)
# 3. Commit and push

git add .
git commit -m "Update content"
git push
```

GitHub Pages will auto-deploy in 1-2 minutes!

## Custom Domain (Optional)

1. Buy a domain (Namecheap, Google Domains, etc.)
2. Add `CNAME` file to root with your domain:
   ```
   www.yourdomain.com
   ```
3. Configure DNS:
   - Type: CNAME
   - Name: www
   - Value: yourusername.github.io
4. Enable HTTPS in GitHub Pages settings

## Performance Optimization

### Before going live:

1. **Optimize Images**:
   ```bash
   # Use tools like ImageOptim, TinyPNG
   # Or online: squoosh.app
   ```

2. **Test Performance**:
   - Open in Chrome
   - F12 → Lighthouse
   - Run audit
   - Aim for 95+ score

3. **Enable Caching** (automatic with GitHub Pages)

## Troubleshooting

### Site not loading?
- Wait 3-5 minutes after enabling Pages
- Check Settings → Pages for deployment status
- Clear browser cache

### Broken links?
- Ensure all URLs use relative paths
- Check console (F12) for errors

### Images not showing?
- Verify image paths are correct
- Check file names match (case-sensitive)

## Need Help?

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [FormSpree Docs](https://help.formspree.io/)
- Contact via your UpdateStream contact page

---

## Maintenance Checklist

- [ ] Update news content weekly
- [ ] Check all links monthly
- [ ] Update RSS feed with new articles
- [ ] Monitor analytics
- [ ] Respond to contact form submissions
- [ ] Update copyright year annually

🎉 **Congratulations!** Your UpdateStream site is now live!

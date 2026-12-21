# Mohammad Saiful Islam — Portfolio

Personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS.
It uses hash-based routing (`#/projects`, `#/research`, `#/about`, `#/contact`, `#/cv`) and relative asset paths (`base: './'`), so it deploys cleanly on **GitHub Pages** (`github.io`) with no server rewrites.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (`github.io`)

1. Push the contents of this project (including the hidden `.github/workflows/deploy.yml` file) to your GitHub repository (`main` or `master` branch).
2. Ensure your repository visibility is **Public** (for free GitHub Pages on personal accounts).
3. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Leave **Custom domain** blank unless you own a domain and have configured DNS records.
4. Open the **Actions** tab and wait for **Deploy Portfolio to GitHub Pages** to complete with a green checkmark (if it does not start automatically, click it and choose **Run workflow**).
5. Your live portfolio URL will appear under **Settings → Pages**:
   - For a repository named `MyPortfolio`: `https://<username>.github.io/MyPortfolio/`
   - For a repository named `<username>.github.io`: `https://<username>.github.io/`

## Notes

- Replace the `MSI` portrait placeholder and illustrative project previews with approved photographs/screenshots before publishing as your final CV site.
- Review the printable CV view (`/#/cv`) before sharing externally.

<<<<<<< HEAD
# Suraj Kumar Gupta — Portfolio

A small, responsive static portfolio for GitHub and Cloudflare Pages. It uses plain HTML, CSS, and JavaScript; no framework, package installation, server runtime, or paid backend is required.

## Repository structure

```text
.
├── index.html          # Portfolio content and SEO metadata
├── styles.css          # Responsive styling and reduced-motion support
├── script.js           # Mobile navigation, EN/नेपाली switch, section reveals
├── _headers            # Static asset cache and security headers
├── sitemap.xml
├── robots.txt
└── public/
    ├── profile.jpg     # Original uploaded profile photo
    ├── resume.pdf      # Uploaded resume, offered as a download
    ├── favicon.svg
    └── og-card.svg     # Social sharing preview
```

## Run locally

There is no build step. Serve the repository root with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

You can also open `index.html` directly in a browser. Site assets use paths relative to the HTML file, so CSS, JavaScript, the photo, favicon, and CV still resolve when opened from disk. A production check can be done by serving the root directory and checking the home page, `public/profile.jpg`, `public/resume.pdf`, and `public/favicon.svg` return successfully.

## Deploy to Cloudflare Pages from GitHub

1. Create an empty GitHub repository (for example, `suraj-portfolio`), then from this directory run:

   ```sh
   git init -b main
   git add index.html styles.css script.js _headers robots.txt sitemap.xml README.md public/
   git commit -m "Build personal portfolio website"
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPOSITORY>.git
   git push -u origin main
   ```

   Replace the remote URL with the GitHub repository URL you created. If this directory is already a Git repository, skip `git init` and connect/push the existing branch instead.
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**. Authorize GitHub, choose this repository, and select the production branch.
3. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | None |
   | Build command | Leave blank (no build step) |
   | Build output directory | `.` (repository root) |
   | Root directory | `/` (repository root) |

4. Save and deploy. Check the generated `*.pages.dev` address and verify the home page, language switch, navigation, project links, and CV downloads.
5. Cloudflare Pages Git integration deploys the production branch after each push. Other branches and pull requests can receive preview deployments. Confirm the production branch and automatic deployments under the Pages project's build settings.

## Connect `surajkumargupta1.com.np`

After the first successful Pages deployment:

1. In the Pages project, open **Custom domains → Set up a domain** and enter `surajkumargupta1.com.np`.
2. For this apex domain, Cloudflare requires it to be a zone on the same Cloudflare account. Add the domain to Cloudflare and update its registrar's authoritative nameservers to the two nameservers Cloudflare assigns. Check the registrar's requirements for `.com.np` before changing nameservers.
3. Complete the custom-domain activation in Pages. Cloudflare will create/associate the DNS record. Wait for DNS and certificate provisioning; then verify both `https://surajkumargupta1.com.np` and the Pages project's Custom domains status before announcing the domain.
4. Optionally add `www.surajkumargupta1.com.np` through the same Custom domains screen if you want that hostname too. Configure a redirect to the apex if you choose to support it.

Do not manually point the apex DNS at `pages.dev` and assume setup is complete: first associate the custom domain in the Pages dashboard. Changing nameservers can affect existing DNS at the domain, so inventory and recreate any current email or website records in the Cloudflare zone before the nameserver change. HTTPS is provisioned by Cloudflare after DNS/domain activation; deployment and domain activation are separate steps.

## Updating content

- Edit text in `index.html`. English and Nepali strings sit together in `data-en` and `data-ne` attributes.
- Replace `public/profile.jpg` to change the image while preserving the same public URL.
- Replace `public/resume.pdf` to update the downloadable CV.
- Update the canonical URL and social metadata in the `<head>` if the site domain changes.
- The contact links and project URLs are regular anchors, so they can be updated directly in the HTML.

## Content notes

Education dates, skills, project summaries, and the student-performance model metrics were transcribed from the supplied resume. Repository URLs are the links embedded in that PDF. House Price Prediction was also named on the supplied public LinkedIn profile. The site does not include unverified weather prediction details or add projects/results that lack source evidence.
=======
# portfolio
>>>>>>> 63aaa0f044d3ffafc451c545019d62b46d21ea8e

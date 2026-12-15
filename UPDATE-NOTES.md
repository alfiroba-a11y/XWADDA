XWADDA updated project bundle — 15 Dec 2026

Upload/commit the contents of this entire folder to the root of your GitHub repository, including public/assets, app, database, deploy, server.js, and portal.js. Do not upload server.js by itself: the site and admin depend on the public assets being present.

This bundle includes prior dashboard, escrow fee, calculator, and kiosk changes, plus these search-visibility updates:
- Homepage title, description, canonical URL, Open Graph and Twitter metadata now use the Xwadda name and xwadda.site domain.
- Homepage WebSite, Organization, and WebPage structured data consistently identify Xwadda at https://xwadda.site/.
- The home page visibly identifies xwadda.site as the official site, links Create escrow in the main navigation, and retains Log in/Create account links.
- Sign-in and sign-up pages have unique descriptions and canonical URLs. Their public URLs and the public service pages are listed in the sitemap.
- Legacy index.html and index.php entry points now serve the current homepage rather than the old XWADDA.KE workspace preview.

Search engines make their own ranking and snippet decisions. After deploying, verify xwadda.site in Google Search Console, submit https://xwadda.site/sitemap.xml, and request indexing for the homepage. Crawling and updating results may take time.

Configuration:
- Copy .env.example to .env and set secrets in the hosting environment. Do not commit .env.
- Install dependencies with npm install and start with npm start on Node.js 24+.
- Preserve the production database and existing environment variables during deployment.
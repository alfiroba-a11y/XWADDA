XWADDA updated project bundle — 9 Dec 2026

Upload/commit the contents of this entire folder to the root of your GitHub repository, including public/assets, app, database, deploy, server.js, and portal.js. Do not upload server.js by itself: the site and admin depend on the public assets being present.

This update:
- Adds KES 300 to the existing escrow fee when the deal amount is strictly above KES 27,000, or above its current-rate USDT equivalent. The calculator and new escrow creation share this fee calculation. Previously created deals retain their saved agreed fees.
- Keeps admin sections collapsed on login. They expand when selected; dashboard shortcut links still open their target section.
- Straightens the homepage calculator/converter and shortens the buy/sell USDT kiosk text.
- Retains the admin inline recovery styling and cache-busted stylesheets from the prior update.

Configuration:
- Copy .env.example to .env and set secrets in the hosting environment. Do not commit .env.
- Install dependencies with npm install and start with npm start on Node.js 24+.
- Preserve the production database and existing environment variables during deployment.
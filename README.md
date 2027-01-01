# HIGHEST BUNDLES — VS Code starter

## Open the project
1. Download and extract `HIGHEST-BUNDLES-VSCODE.zip`.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Choose the extracted `HIGHEST-BUNDLES-VSCODE` folder.
5. Open `index.html`.
6. If you have the Live Server extension, click **Go Live**.

## Included pages
- `index.html` — homepage
- `packages.html` — MTN, Telecel and AT packages
- `checkout.html` — demo checkout
- `about.html`, `contact.html`, `faq.html`
- `terms.html`, `refund.html`, `privacy.html`
- `admin.html` — dashboard preview only
- `styles.css`, `app.js`, `packages.js`

## Important: not production-ready
This starter has a working front-end package browser and a demonstration order form. It does NOT process payments or deliver data. Demo orders are stored only in the browser's localStorage. The admin page is a visual preview with no authentication. Do not publish the admin preview as a live admin dashboard.

Before accepting real orders:
1. Create a new Supabase project.
2. Implement database tables, Row Level Security and secure admin authentication.
3. Implement server-side Paystack initialization, verification and webhook handling.
4. Confirm FA Digital API partner access, current prices, service IDs, purchase endpoint and request schema.
5. Implement secure supplier purchasing and transaction-status handling on the server.
6. Test payment and delivery end-to-end before launch.

Never place Paystack secret keys, FA Digital API keys or Supabase service-role keys in frontend JavaScript.

## Price notes
The package costs and proposed selling prices are based on the screenshots supplied by the owner. Telecel 10GB cost is provisional at GH₵38.85 and must be confirmed. Prices are editable in `packages.js` for this prototype; a production version should store them securely in Supabase and sync supplier costs only through a secure backend.

## Netlify
Deploy the public customer pages only after reviewing the legal pages and business information. Exclude `admin.html` from public deployment until secure authentication and authorization are implemented.

# Surya Akhil | Portfolio

## Run locally

Use Node.js 22.12+ or 24. Run `npm ci` and `npm run dev`. Open the local address printed by Vite. The root HTML is a Vite entry point and needs the development server or a production build.

## Update content

Edit `src/data.js` for profile text, links, stats, projects, skills and service prices. Project covers use illustrated icons and patterns. To include skill levels, set the corresponding skill category in `profile.levels`. The services section appears when `services` has entries. Keep the portrait and downloadable PDF in `public/`.

## Contact

The phone number is also used for WhatsApp. Check that the number accepts WhatsApp messages before sharing. Without a provider, the form opens the visitor’s email app with a prefilled draft.

For direct submission, create a form at https://formspree.io/ and set `VITE_FORMSPREE_ID` to its public form ID, or set `VITE_WEB3FORMS_KEY` to a public Web3Forms access key from https://web3forms.com/. Use one provider. Set the variable in Vercel project settings before deployment, or in a local .env file and restart Vite. VITE variables are visible in the browser. Never put private credentials there. After configuration, submit a test and confirm receipt in your inbox.

## Publish

Upload the extracted source to a GitHub repository. In Vercel, choose Add New Project, import the repository and select Vite. Use `npm run build` and output directory `dist`. Set the contact environment variable and deploy. The site includes your photo, resume, email and phone number. Deploy only if you want them public.

For a local production check run `npm run build` and `npm run preview`. The built site is also suitable for static hosting from the root of a domain.

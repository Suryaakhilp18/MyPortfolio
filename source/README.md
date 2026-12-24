# Portfolio source

The editable React application behind [Surya Akhil’s portfolio](https://suryaakhilp18.github.io/MyPortfolio/). Vite builds the static site and GSAP handles the scrolling project gallery.

![React](https://img.shields.io/badge/React-202C3B?style=for-the-badge&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6141C8?style=for-the-badge&logo=vite&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-086C87?style=for-the-badge&logo=tailwindcss&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-235234?style=for-the-badge&logo=greensock&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-202020?style=for-the-badge&logo=threedotjs&logoColor=white)

[**Published site**](../README.md) · [**Profile data**](./src/data.js) · [**Motion**](./src/motion.js) · [**Public assets**](./public/)

## Local development

Use Node.js 22.12+ or 24 with npm. From `source/` run the following commands.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The repository root holds the published build, while this directory holds the application source.

## Update the portfolio

| Change | File |
| --- | --- |
| Profile, projects, skills, prices and links | [data.js](./src/data.js) |
| Page components and contact form | [main.jsx](./src/main.jsx) |
| Gallery animation | [motion.js](./src/motion.js) |
| Layout and responsive styles | [style.css](./src/style.css) |
| Portrait and PDF résumé | [public](./public/) |

The services section appears when `services` has entries. Set `profile.levels` for skill categories that should show proficiency levels. The contact number also supplies the WhatsApp link.

## Contact form

By default, submitting the form opens a prefilled email draft. For direct submission, choose one provider and set its public identifier in `source/.env.local` or the hosting environment.

- [Formspree](https://formspree.io/) uses `VITE_FORMSPREE_ID`.
- [Web3Forms](https://web3forms.com/) uses `VITE_WEB3FORMS_KEY`.

Restart Vite after editing these variables. Values prefixed with `VITE_` are visible in the browser. Keep private credentials out of the bundle.

## Preview and publish

Run `npm run build` and `npm run preview`. Check mobile layout, reduced motion, keyboard navigation and résumé links. The [root guide](../README.md#deployments) describes the GitHub Pages workflow. For Vercel, set the project root to `source`, the build command to `npm run build` and the output directory to `dist`.

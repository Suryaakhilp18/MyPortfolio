# Surya Akhil · Developer Portfolio

![React](https://img.shields.io/badge/React-202C3B?style=for-the-badge&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6141C8?style=for-the-badge&logo=vite&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-086C87?style=for-the-badge&logo=tailwindcss&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-235234?style=for-the-badge&logo=greensock&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-202020?style=for-the-badge&logo=threedotjs&logoColor=white)

[![Live portfolio](https://img.shields.io/badge/Live%20portfolio-0F766E?style=for-the-badge&logo=googlechrome&logoColor=white)](https://suryaakhilp18.github.io/MyPortfolio/) [![Resume](https://img.shields.io/badge/Resume-1E3A5F?style=for-the-badge&logo=github&logoColor=white)](./resume.pdf) [![Source](https://img.shields.io/badge/Source-515B6B?style=for-the-badge&logo=github&logoColor=white)](./source/)

**[Explore the live portfolio](https://suryaakhilp18.github.io/MyPortfolio/)** · [Resume (PDF)](https://suryaakhilp18.github.io/MyPortfolio/resume.pdf) · [Resume (Word)](https://suryaakhilp18.github.io/MyPortfolio/resume.docx) · [LinkedIn](https://www.linkedin.com/in/surya-akhil-parupalli-589b9928a/)

I’m Parupalli Surya Akhil, a computer science undergraduate at Aditya University. I build AI-assisted apps for everyday tasks and automate repetitive workflows with n8n.

[![Surya Akhil’s portfolio homepage with a five-panel portrait and links to projects and contact details](./portfolio-preview.jpg)](https://suryaakhilp18.github.io/MyPortfolio/)

## Selected projects

| Project | What it does |
| --- | --- |
| [ORCA Mobile](https://github.com/Suryaakhilp18/ORCA_MOBILE_APP) | Combines coastal alerts, marine forecasts and route maps in a mobile app built with my team. |
| [GHADA](https://github.com/Suryaakhilp18/GHADA) | Lets people track expenses in six languages and plan around irregular income. |
| [AI Email Agent](https://github.com/Suryaakhilp18/My-Email-Agent) | Uses n8n to interpret incoming Gmail messages and reply in the original thread. |
| [SousVoice](https://github.com/Suryaakhilp18/SousVoice) | Guides cooks through recipes by voice in English, Hindi and Telugu. |
| [PHC Bridge 2.0](https://github.com/Suryaakhilp18/PHC-Bridge) | Lets clinics create referrals offline and sync them when connectivity returns. |

[Browse all nine projects](https://suryaakhilp18.github.io/MyPortfolio/#projects)

## How the site works

The portfolio uses React, Vite and Tailwind CSS. GSAP ScrollTrigger moves the project cards along a Three.js curve as you scroll. Visitors who prefer reduced motion see a static grid. Each card opens a project summary with keyboard navigation and a link to the repository.

## Run locally

Use Node.js 22.12 or later with npm.

```sh
git clone https://github.com/Suryaakhilp18/MyPortfolio.git
cd MyPortfolio/source
npm ci
npm run dev
```

Edit [the portfolio data](./source/src/data.js) to update the profile, projects, skills and contact links. The portrait and downloadable PDF live in [source/public](./source/public/). The [source guide](./source/README.md) covers optional contact form configuration.

## Deployments

| Environment | Live URL | Published from |
| --- | --- | --- |
| Production · GitHub Pages | **[suryaakhilp18.github.io/MyPortfolio](https://suryaakhilp18.github.io/MyPortfolio/)** | Root of `main` |

To preview a release, run `npm run build` followed by `npm run preview` from `source/`. Copy the contents of `source/dist/` to the repository root, keeping the relative asset paths intact. Commit the source and built files together and push to `main`. GitHub Pages publishes the updated site.

## Contact

[Email me](mailto:suryaakhil232253@gmail.com) · [LinkedIn](https://www.linkedin.com/in/surya-akhil-parupalli-589b9928a/) · [GitHub](https://github.com/Suryaakhilp18)

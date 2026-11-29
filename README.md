# Projects Powney

A static index of software and home automation projects for [projects.powney.au](https://projects.powney.au), built with Astro, TypeScript, build-time React components and Bootstrap's CSS grid. The production site needs no server runtime, database or client-side JavaScript.

## Run locally

Use Node.js 22 LTS (22.12 or later). Run `npm ci`, then `npm run dev`. Use `npm run build` to check types and generate the site, or `npm run preview` to preview that build. Deploy the contents of `dist/` at the root of a static host.

## Publish a project or update

- Copy a Markdown file in [projects](src/content/projects/). Its filename is the page slug. Provide the title, category, display order, what and why. The cover, gallery, risk and introductory body are optional.
- Keep display order newest first. Card numbers count down from the total, so the oldest project is always `01`.
- Put card illustrations and screenshots in [public/images](public/images/) and give each descriptive alt text. `cover` appears below the homepage card title; use a 360:128 illustration based on the project's own visual style. Add real screenshots to `gallery` to replace the project page's screenshot placeholder.
- Screenshots stack vertically to the right of the timeline on desktop (992px and up). On narrower screens they follow the timeline at the bottom of the page.
- Match the project hero to its illustration by adding a `data-project` colour rule for its slug in [the stylesheet](src/styles/site.css). Check that the label and body text remain readable against the background.
- Copy a dated entry in [updates](src/content/updates/). Group commits from one or two consecutive calendar days by Git author date. Set `project` to the slug and `date` to the final day (`YYYY-MM-DD`); add `start` for a two-day entry. The timeline lists updates newest first. If no history is available, leave the timeline empty rather than estimating dates.
- Edit the [introduction](src/content/introduction.md) and [About me](src/content/about.md) copy. Set `photo` and `alt` in the About file to use a real profile photo.
- Rebuild and redeploy after editing. The index shows three cards per row from 992px, two from 576px, and one on smaller screens.

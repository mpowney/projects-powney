# Projects Powney

A static index of software and home automation projects for [projects.powney.au](https://projects.powney.au), built with Astro, TypeScript, build-time React components and Bootstrap's CSS grid. The production site needs no server runtime, database or client-side JavaScript.

## Run locally

Use Node.js 22 LTS (22.12 or later). Run `npm ci`, then `npm run dev`. Use `npm run build` to check types and generate the site, or `npm run preview` to preview that build. Deploy the contents of `dist/` at the root of a static host.

## Deploy to Cloudflare Pages

The [deployment workflow](.github/workflows/deploy.yml) builds each push to `main` and publishes only after the build passes. Configure production once before pushing:

1. Create a [Direct Upload Pages project](https://developers.cloudflare.com/pages/get-started/direct-upload/#create-your-project) rather than connecting the Git repository. Run `npx wrangler login` and `npx wrangler pages project create`; choose a project name (such as `projects-powney`) and set the production branch to `main`.
2. Create a [Cloudflare API token](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/#generate-an-api-token) with **Account > Cloudflare Pages > Edit**, scoped to the account that owns the project.
3. In GitHub **Settings > Environments**, create or reuse `production`, restrict deployment branches to `main`, and add:

   | Name | Type | Value |
   | --- | --- | --- |
   | `CLOUDFLARE_ACCOUNT_ID` | Environment variable | Cloudflare account ID, not the zone ID |
   | `CLOUDFLARE_PAGES_PROJECT` | Environment variable | Pages project name, not its URL |
   | `CLOUDFLARE_API_TOKEN` | Environment secret | Cloudflare API token |

4. Push to `main` and check **Actions > Deploy static site to Cloudflare Pages**. On the production `*.pages.dev` URL, verify the homepage, a project link, and that a nonexistent URL returns the custom 404 page with HTTP status `404`.
5. In the Pages project, add [`projects.powney.au` as a custom domain](https://developers.cloudflare.com/pages/configuration/custom-domains/). Follow the setup prompts to replace the old DNS record with the Pages target. If DNS is hosted elsewhere, update the CNAME there after adding the domain in Pages. Verify the site over HTTPS before retiring the Azure deployment and removing the old GitHub variables.

## Publish a project or update

- Copy a Markdown file in [projects](src/content/projects/). Its filename is the page slug. Provide the title, category, display order, `what`, and at least one technology in `tags`. Add a one-sentence `whyShort` for the homepage card and a fuller `whyLong` paragraph for the project detail page. Use standard spellings such as `TypeScript`, `.NET`, and `PostgreSQL`; tags appear at the bottom of both the homepage card and the project page hero. The cover, gallery, risk and introductory body are optional.
- `whyLong` supports Markdown links, emphasis, paragraphs and lists. Use a YAML literal block (`whyLong: |-`) to preserve line breaks for paragraphs and lists. Raw HTML is not rendered, and `whyShort` stays plain text.
- Keep display order newest first. Card numbers count down from the total, so the oldest project is always `01`.
- Put card illustrations and screenshots in [public/images](public/images/) and give each descriptive alt text. `cover` appears below the homepage card title; use a 360:128 illustration based on the project's own visual style. Add real screenshots to `gallery` to replace the project page's screenshot placeholder.
- Screenshots stack vertically to the right of the timeline on desktop (992px and up). On narrower screens they follow the timeline at the bottom of the page.
- Match the project hero to its illustration by adding a `data-project` colour rule for its slug in [the stylesheet](src/styles/site.css). Check that the label and body text remain readable against the background.
- Copy a dated entry in [updates](src/content/updates/). Group commits from one or two consecutive calendar days by Git author date. Set `project` to the slug and `date` to the final day (`YYYY-MM-DD`); add `start` for a two-day entry. The timeline lists updates newest first. If no history is available, leave the timeline empty rather than estimating dates.
- Edit the [introduction](src/content/introduction.md) and [About me](src/content/about.md) copy. Set `photos` to one or more head-centred square images in [public/images](public/images/) and `alt` to a shared portrait description. Photos flip every five seconds and pause on hover; the first stays visible when reduced motion is enabled. The rotation includes Mark's [GitHub](https://github.com/mpowney) and [Mastodon](https://mastodon.au/@mpowney) portraits as well as personal photos he supplied.
- Rebuild and redeploy after editing. The index shows three cards per row from 992px, two from 576px, and one on smaller screens.

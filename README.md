# Projects Powney

A static index of software and home automation projects for [projects.powney.au](https://projects.powney.au), built with Astro, TypeScript, build-time React components and Bootstrap's CSS grid. The production site needs no server runtime, database or client-side JavaScript.

## Run locally

Use Node.js 22 LTS (22.12 or later). Run `npm ci`, then `npm run dev`. Use `npm run build` to check types and generate the site, or `npm run preview` to preview that build. Deploy the contents of `dist/` at the root of a static host.

## Deploy to Azure Blob Storage

The [deployment workflow](.github/workflows/deploy.yml) builds each push to `main` and publishes only after the build passes. Configure production once before pushing:

1. In an Azure Storage account, enable **Static website**. Set the index document to `index.html` and the error document to `404.html`. Dedicate the resulting `$web` container to this site: deployment removes blobs that are no longer present in the build.
2. Create a Microsoft Entra app registration and grant its service principal **Storage Blob Data Contributor** on that container. The storage account must allow the GitHub runner to reach its blob endpoint.
3. In the app registration, open **Certificates & secrets > Federated credentials > Add credential** and select **GitHub Actions deploying Azure resources**.
   - Enter the GitHub repository owner and repository name. For **GitHub Organization ID**, use the numeric ID of the repository owner, even if it is a personal account. For **Repository ID**, use the numeric ID of the repository itself. To find both, open the [GitHub REST API response for this repository](https://api.github.com/repos/mpowney/projects-powney): `owner.id` is the organization ID and the top-level `id` is the repository ID. For a fork, use its own `https://api.github.com/repos/OWNER/REPO` endpoint.
   - Select entity type **Environment**, enter `production` as the GitHub environment name, and give the credential a name such as `github-production`.
   - Verify that the subject follows GitHub's [immutable subject format](https://docs.github.com/en/actions/reference/security/oidc#immutable-subject-claims): `repo:OWNER@OWNER-ID/REPO@REPO-ID:environment:production`. The audience should be `api://AzureADTokenExchange`. Select **Add**. No client secret or storage key is needed.
4. In GitHub **Settings > Environments**, create `production`, restrict deployment branches to `main`, and add these **environment variables**:

   | Variable | Value |
   | --- | --- |
   | `AZURE_CLIENT_ID` | App registration's application (client) ID |
   | `AZURE_TENANT_ID` | Directory (tenant) ID |
   | `AZURE_SUBSCRIPTION_ID` | Subscription containing the storage account |
   | `AZURE_STORAGE_ACCOUNT` | Storage account name, not its URL |

5. Push to `main` and check **Actions > Deploy static site to Azure Storage**. After success, open the **Primary endpoint** under Azure's **Static website** settings and follow a project link. The website endpoint serves index documents; the blob endpoint is for uploads. Custom-domain routing and HTTPS for `projects.powney.au` are configured separately.

## Publish a project or update

- Copy a Markdown file in [projects](src/content/projects/). Its filename is the page slug. Provide the title, category, display order, what and why. The cover, gallery, risk and introductory body are optional.
- Keep display order newest first. Card numbers count down from the total, so the oldest project is always `01`.
- Put card illustrations and screenshots in [public/images](public/images/) and give each descriptive alt text. `cover` appears below the homepage card title; use a 360:128 illustration based on the project's own visual style. Add real screenshots to `gallery` to replace the project page's screenshot placeholder.
- Screenshots stack vertically to the right of the timeline on desktop (992px and up). On narrower screens they follow the timeline at the bottom of the page.
- Match the project hero to its illustration by adding a `data-project` colour rule for its slug in [the stylesheet](src/styles/site.css). Check that the label and body text remain readable against the background.
- Copy a dated entry in [updates](src/content/updates/). Group commits from one or two consecutive calendar days by Git author date. Set `project` to the slug and `date` to the final day (`YYYY-MM-DD`); add `start` for a two-day entry. The timeline lists updates newest first. If no history is available, leave the timeline empty rather than estimating dates.
- Edit the [introduction](src/content/introduction.md) and [About me](src/content/about.md) copy. Set `photo` and `alt` in the About file to use a real profile photo.
- Rebuild and redeploy after editing. The index shows three cards per row from 992px, two from 576px, and one on smaller screens.

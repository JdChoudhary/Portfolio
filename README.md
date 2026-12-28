# JD Choudhary’s portfolio

Personal website for [JD Choudhary](https://jdchoudhary.com). Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Projects and blog posts live in the repository as MDX files.

## Run locally

Use Node.js 22 and pnpm. From the repository root, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The site has defaults for both settings below. To override them, create a `.env.local` file in the repository root.

```dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3000
GITHUB_CONTRIBUTIONS_API_URL=https://github-contributions-api.jogruber.de
```

Set `NEXT_PUBLIC_APP_URL` to the deployed origin without a trailing slash for production. It defaults to `https://jdchoudhary.com`.

## Update the site

| Content | Where to edit |
| --- | --- |
| Name, avatar, and rotating tagline | [Profile data](features/portfolio/data/user.ts) |
| Social links and GitHub handle | [Social profiles](features/portfolio/data/social-links.ts) |
| Education, skills, certifications, and bookmarks | [Portfolio data](features/portfolio/data) |
| Navigation, metadata, and site URL | [Site configuration](config/site.ts) |
| Homepage sections and ordering | [Homepage](app/%28app%29/page.tsx) |
| Project pages | [Project MDX files](features/blog/content/projects) |
| Blog posts | [Blog MDX files](features/blog/content/blog) |

For a new post or project, copy an existing MDX file in the corresponding directory. Give it a unique filename, update the frontmatter and body, then check the listing and detail page locally.

### Resume

The [resume page](app/%28app%29/resume/page.tsx) uses one Google Drive file ID for the preview image, full PDF, and download. To replace it, upload the PDF to Drive, allow anyone with the link to view it, and set `RESUME_FILE_ID` to the part between `/d/` and `/view` in the sharing URL. Check `/resume` in a signed-out browser to confirm public access.

### GitHub contributions

The [server fetcher](features/portfolio/data/github-contributions.ts) requests the last year of activity and caches it for 24 hours. The calendar opens at the latest week. Scroll left to see older activity. If the request fails or returns no contributions, the graph stays hidden.

## Checks and production

| Command | Purpose |
| --- | --- |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build locally |

## License

[MIT](LICENSE)

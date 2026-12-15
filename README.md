## Random Status Catto's

A very useless website which "generates" random HTTP status cats using [http.cat](https://http.cat/).

<img src="docs/images/screenshot.jpg" width="500" alt="The website showing &quot;429, too many requests.&quot; above a photo of a crowd of cats looking up at the camera.">

Requires Node 24 for the Cloudflare dependencies.

### How to deploy

In case you looked at this useless website and decided you need your own.

**The easy way:** fork it and use the [GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/) in Cloudflare.

- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy --assets ./dist --compatibility-date 2026-12-15`

**The stubborn way:** using GitHub Actions. Deploy it initially from your own machine with `npm run deploy`, as creating the Worker needs a token with admin permissions for Workers. After that, a token that [can only edit that Worker](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/) is enough. Or if you think I'm a dumbass who cares too much, just use the admin one for everything and deploy it entirely using Actions.

If you want to connect a custom domain, connect it via Cloudflare's control panel or using `CLOUDFLARE_DOMAIN`, but then the token also needs write permissions for Workers Routes.

### Variables

- `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`: secrets for GitHub Actions
- `INITIAL_HTTP_STATUS`: the first cat, random if not set
- `INITIAL_STATUS_MESSAGE`: text displayed in the URL to detect fresh visitors

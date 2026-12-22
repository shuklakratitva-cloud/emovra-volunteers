# Emovra Volunteers

The volunteer website for Emovra: https://emovravolunteers.pages.dev

- React + Vite. `npm install`, then `npm run dev` (local) or `npm run build` (output in `dist/`).
- Hosted on Cloudflare Pages (project `emovravolunteers`). Every push to `main` rebuilds the site; pull requests get a preview link.
- Talks to the same backend as the main site, https://emovra.onrender.com/api (set `VITE_API_URL` to use another).
- The main site and backend live in [shuklakratitva-cloud/emovra](https://github.com/shuklakratitva-cloud/emovra).

Pages:
- `/` sign in, apply, status, and the volunteer workspace (queue, tickets, chat, training, points, certificate)
- `/verify` public certificate check

Volunteering with Emovra is unpaid.

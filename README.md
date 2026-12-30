# Before Cut

Before Cut is a pre-publication review service for video creators. We help creators verify factual claims, trace footage, and check how sensitive topics are framed before an episode or Short goes live.

This repository contains the Next.js landing page, an interactive fictional sample report, and a contact form that opens a prefilled draft in Gmail. Visitors can use their default email app instead. They review and send the message from their own account.

## Run with Docker Compose

With Docker running, open the project folder and run:

```sh
docker compose up
```

Open [http://localhost:3000](http://localhost:3000). Use `docker compose up --build` after changing the source. To stop the service and remove its container, run `docker compose down`.

## Run with Node.js

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To preview a production build, run `npm run build` followed by `npm start`.

## Configuration

| Variable | What it controls |
| --- | --- |
| `BEFORE_CUT_PORT` | Host port for Docker Compose. Defaults to `3000`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public recipient address used by the contact form. Set it in `.env.local` for Next.js or `.env` for Docker Compose. Restart the dev server or rebuild the Docker image after changing it. |

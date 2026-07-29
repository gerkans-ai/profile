# Gerardus Kanters — Portfolio

Personal portfolio for Gerardus Kanters, a Social Media Expert and Social Media Specialist based in Jakarta, Indonesia. The site presents his professional experience, social media expertise, digital marketing work, content creation capabilities, and contact information.

## Features

- Responsive portfolio layout with dark and light themes
- Smooth entrance animations and interface transitions
- Professional experience and expertise sections
- LinkedIn and email contact paths
- Validated contact form
- Search and social-sharing metadata, including JSON-LD structured data

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Hook Form and Zod

## Local development

Requirements: a current Node.js release and npm.

```bash
npm install
npm run dev
```

The development site is served at `http://localhost:5173` by default.

Place Gerardus's approved profile image at:

```text
public/gerardus-kanters.png
```

The current placeholder is the public avatar associated with Gerardus's
[Cake profile](https://www.cake.me/me/gerard-kanters). Replace it with an
approved high-resolution original before final publication if available;
public availability alone does not establish a reuse license.

## Available scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run start:server
```

The production build is written to `dist/`.

## Contact form configuration

Copy `.env.example` to `.env` and configure the applicable delivery mode. For a serverless deployment:

```env
SERVERLESS_SEND_EMAIL=true
RESEND_API_KEY=your_api_key_here
RESEND_EMAIL_TO=gerarduskanters@gmail.com
RESEND_EMAIL_FROM=your_verified_sender@example.com
```

For the included Node server, set `SERVERLESS_SEND_EMAIL=false`.

## Public profile

- LinkedIn: <https://www.linkedin.com/in/gerard-kanters/>
- Email: <gerarduskanters@gmail.com>

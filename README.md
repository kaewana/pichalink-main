# PichaLink

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

The application has been renamed to **PichaLink** (previously SnapLink).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The app now lets clients search for service providers (photographers, videographers, editors) via the **Explore** page. Clicking a profile records a view count and allows clients to message the provider. Providers can log in and visit the **Dashboard** to see who viewed their profile and read client messages.

### Authentication & State

Authentication is handled entirely on the client using `app/context/AuthContext.tsx`. The context exports `user`, `login`, `logout` and `updateUser` helpers (internally backed by `setUser`).  Users must provide a **password** when signing up; the login form checks the stored password on subsequent visits (stored in `localStorage` for demo purposes).  The user object is initialized from `localStorage` in the `useState` initializer to avoid React hook warnings, and is kept in sync automatically whenever it changes.  This setup is type‑safe thanks to the strict compiler settings in `tsconfig.json`.

### TypeScript Configuration

The project is configured with strict type checking (`"strict": true` in `tsconfig.json`), which helps surface issues such as calling `setState` inside effects or mis‑typed `user` objects.  Adjustments to `tsconfig.json` can be made if you encounter compilation errors due to project changes.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

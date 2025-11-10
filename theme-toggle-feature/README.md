This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## About This Project

This project is a small demo focused on **theme toggle options** in a Next.js app.  
It showcases different UI components—a button, dropdown menu, and switch—that let you toggle between **light**, **dark**, and a custom **random** theme.  
The implementation uses [`next-themes`](https://github.com/pacocoursey/next-themes) for theme state management and Tailwind CSS for styling.

<p align="center">
<img src="./public/light-theme.png" width="300" height="400" alt="Light Theme" />
<img src="./public/dark-theme.png" width="300" height="400" alt="Dark Theme" />
<img src="./public/random-theme.png" width="300" height="400" alt="Random Theme" />
</p>

## Running the Project

To start the development server:

```bash
npm install
npm run dev
# or
yarn install && yarn dev
# or
pnpm install && pnpm dev
# or
bun install && bun dev
```

Then open http://localhost:3000 in your browser to see it in action.

You can start editing the main page at app/page.tsx. The page auto-updates as you make changes.

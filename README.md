This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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



## The structure of app.

User data is fetched from an API and displayed on the homepage, where each user’s name, email, and address are shown in a list format. Clicking on any user item navigates to a dedicated user details page that displays complete information about that user. The application also includes a contact form built with React Hook Form, featuring validation for the name, email, and message fields, all of which must be filled before submission. Additionally, a 404 Not Found page is implemented with a simple and clean user interface design.

## Data fetching strategy

The component is marked with "use client" to enable client-side rendering.

Data is fetched from an external API using fetch() inside useEffect.

useState manages the loading, error, and data states.

The cache: "no-cache" option ensures fresh data on every request.

## form validation

The form is managed and validated using React Hook Form, which simplifies form handling and state management. Validation messages are displayed below each input field to guide users, preventing form submission until all required data is correctly entered.

## Challenges

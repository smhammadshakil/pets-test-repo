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

## Trafilea live coding quest REACT

Given this repo you will need to find a way out to make this work:

- src/services/api.ts contains the services of petProfiles , petsFoods and petsDetails
- fetchPetsProfiles() returns a list of pet profiles with id, type, and name.
- fetchPetsFood(type) returns a food object for a given pet type (may randomly fail).
- fetchPetDetails(id) returns additional data like color and weight.
- Fetch all pet profiles.
  For each profile, fetch:

  - It's food by calling getPetFoodByType(type)
  - It's details by calling getPetDetails(id)
  - Retry getPetFoodByType once if it fails.
  - Discard any pet entries that are missing any required fields: name, food, color, or weight.
  - Return a list of completed pet objects:
    - Return a list of completed pet objects:  
       { name: string, food: string, color: string, weight: number }<br>
      <b> The final result should be sorted by weight in descending order.</b><br>
      Your code should be clean, resilient, and testable.

-
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

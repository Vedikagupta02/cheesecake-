# The Cheesecake Diaries

A beautifully crafted, dark and moody web application dedicated to the pursuit of the perfect cheesecake. Built with Next.js 14 and styled with Tailwind CSS to emulate candlelit food photography aesthetics.

## Features

- **Dark & Moody Aesthetic**: Custom color palette featuring rich chocolates and golds, complete with elegant typography (Playfair Display & Lato).
- **Dynamic Routing**: Individual dynamic pages for detailed recipes (`/recipes/[id]`) and journal entries (`/blog/[id]`).
- **Interactive Shops Map**: A dynamic OpenStreetMap explorer that uses native browser Geolocation to find the user's location and center the map on their surroundings to hunt for local cheesecake spots.
- **Newsletter Sign-up**: A sleek, client-side newsletter sign-up form with a styled success state.

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: `next/font/google`
- **Mapping**: OpenStreetMap embed with `navigator.geolocation`

## Running Locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Note on Assets
The hero section on the homepage expects a video file named `hero.mp4` in the `public/` directory for the full atmospheric background effect.

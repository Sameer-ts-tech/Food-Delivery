# Food Delivery App (Expo + TypeScript)

A simple food-delivery demo mobile app built with Expo Router, React Native and TypeScript. It demonstrates onboarding, authentication, restaurant browsing, search, cart management, and order history.

## Features

- Onboarding flow and user authentication (login/register)
- Browse restaurants and view detailed menus
- Search restaurants and dishes
- Add/remove items to cart and place orders
- View past orders and order details
- Profile, settings and help screens

## Tech Stack

- Expo & Expo Router
- React Native
- TypeScript
- React Navigation
- Context API for state (Auth, Cart)

## Quick Start

Prerequisites: Node.js (LTS), npm or Yarn, and Expo CLI installed globally (`npm i -g expo-cli`).

Install dependencies:

```
npm install
# or
yarn
```

Start the development server:

```
npm run start
# or
yarn start
```

Run on a device or emulator:

```
npm run android   # open on Android emulator/device
npm run ios       # open on iOS simulator (macOS)
npm run web       # run web version
```

Available npm scripts (from `package.json`):

- `start` — `expo start`
- `reset-project` — `node ./scripts/reset-project.js`
- `android` — `expo start --android`
- `ios` — `expo start --ios`
- `web` — `expo start --web`
- `lint` — `expo lint`

## Project Structure

- `src/app/` — app entry & routing (`_layout.tsx`, `index.tsx`)
- `src/context/` — app contexts (`AuthContext.tsx`, `CartContext.tsx`)
- `src/screens/` — screen components (Home, Cart, Orders, Profile, etc.)
- `assets/` — images, icons and static assets

## Notes

- This project uses Expo SDK and the `expo-router` router. Keep the Expo SDK version in `package.json` in sync with your local environment.
- To build standalone binaries or publish, follow Expo's build guides: https://docs.expo.dev/

## License

MIT


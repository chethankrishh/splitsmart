# SplitSmart

A React Native (Expo) mobile & web app that combines two everyday money tools into one:

- **Expense Splitter** — create groups, add shared expenses, and track exactly who owes what with simplified settlements
- **Daily Budget Tracker** — set daily/monthly budgets per category and monitor your personal spending

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React Native + Expo SDK 58 |
| Routing | Expo Router (file-based, `src/app/`) |
| State | React Context + `useReducer` (`usePersistedReducer`) |
| Storage | `@react-native-async-storage/async-storage` (local persistence) |
| Typography | Plus Jakarta Sans (`expo-font` + `@expo-google-fonts/plus-jakarta-sans`) |
| Styling | StyleSheet + custom Dark/Light theme tokens & animated primitives |
| Web Hosting | Netlify (`npx expo export --platform web`) |

---

## Project Structure

```
splitsmart/
├── src/
│   ├── app/                    # Expo Router screens & layouts
│   │   ├── _layout.tsx         # Root layout (font loading, auth guard, tab navigator)
│   │   ├── index.tsx           # Home / Dashboard
│   │   ├── splitter/           # Expense Splitter section
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx       # Groups list
│   │   │   ├── [groupId].tsx   # Group detail & expenses
│   │   │   └── settle.tsx      # Settle-up screen
│   │   └── budget/             # Daily Budget Tracker section
│   │       ├── _layout.tsx
│   │       ├── index.tsx       # Budget overview
│   │       ├── add-expense.tsx # Log a personal expense
│   │       └── categories.tsx  # Manage budget categories
│   ├── components/             # Shared UI components
│   │   ├── auth/               # LoginScreen
│   │   └── common/             # AnimatedPrimitives, Button, WebInstallBanner
│   ├── context/                # Global state & theme providers
│   │   ├── AuthContext.tsx
│   │   ├── BudgetContext.tsx
│   │   ├── SplitterContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/                  # Custom hooks
│   │   ├── useBudgetSummary.ts
│   │   └── usePersistedReducer.ts
│   ├── types/                  # TypeScript type definitions
│   │   ├── budget.ts
│   │   └── splitter.ts
│   └── utils/                  # Helpers (currency, date, split algorithm, theme)
├── assets/                     # App icons, adaptive icons, splash screen, favicon
├── app.json                    # Expo configuration
├── eas.json                    # EAS Build configuration
├── netlify.toml                # Netlify web build & SPA redirect config
└── package.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on specific platform
npx expo start --android
npx expo start --ios
npx expo start --web

# Typecheck
npx tsc --noEmit
```

---

## Web & Android APK

- **Web Export (Netlify)**: Configured in `netlify.toml` (`npx expo export --platform web`, output `dist/`). On web, SplitSmart displays an install prompt and a **Get App** button in the header to download the Android APK.
- **Download Android APK**: [SplitSmart Android Build (EAS)](https://expo.dev/accounts/chethan_krish/projects/splitsmart/builds/87338c74-e6a5-439c-88b9-2d7fdfd28310)
  - You can also override the download link in Netlify environment variables using `EXPO_PUBLIC_APP_DOWNLOAD_URL`.

---

## Features

- [x] Basic login flow with persistent session & logout confirmation modal
- [x] Dark & Light mode with custom SaaS palette and Plus Jakarta Sans typography
- [x] Group creation & member management (Splitter)
- [x] Add / delete shared expenses (Splitter)
- [x] Debt simplification algorithm & settle-up flow (Splitter)
- [x] Category budgets with daily/monthly limits (Budget)
- [x] Expense logging with categories (Budget)
- [x] Shared dashboard showing both modules
- [x] Local device persistence via `AsyncStorage`
- [x] Web install banner & header "Get App" link for Android APK

## License

MIT

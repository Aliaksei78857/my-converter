# Currency Converter

A modern, responsive currency converter built with Next.js 14, TypeScript, and Tailwind CSS. Converts between 10 popular currencies with real-time exchange rates.

## Features

- **Real-time Exchange Rates** — fetches from multiple API sources with automatic fallback
- **10 Currencies** — USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, MXN
- **Auto Conversion** — updates automatically on input or selection change
- **Currency Swap** — one-click swap between source and target
- **URL Persistence** — share conversions via URL parameters
- **Conversion History** — tracks last 10 conversions with reload/clear
- **Input Validation** — real-time validation with error messages
- **Responsive Design** — works on mobile and desktop
- **1-Hour Caching** — optimal performance with Next.js revalidate

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests |
| `npm run test:coverage` | Run tests with coverage |

## Project Structure

```
my-converter/
├── app/
│   ├── api/rates/route.ts      # Exchange rates API endpoint
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page
├── components/
│   ├── AmountInput.tsx          # Amount input with validation
│   ├── CurrencySelect.tsx       # Currency dropdown
│   ├── SwapButton.tsx           # Swap currencies button
│   ├── ConversionResult.tsx     # Result display
│   ├── ConversionHistory.tsx    # History panel
│   └── ErrorMessage.tsx         # Error display
├── types/index.ts               # TypeScript interfaces
├── utils/
│   ├── currency.ts              # Conversion & formatting
│   └── storage.ts               # localStorage utilities
└── mocks/
    ├── handlers.ts              # MSW request handlers
    └── server.ts                # MSW server setup
```

## API

### GET /api/rates

Returns exchange rates with USD as base currency. Falls back through three sources:
1. exchangerate.host
2. open.er-api.com
3. exchangerate-api.com

Response cached for 1 hour.

## Testing

Uses Jest + React Testing Library + MSW. Tests are co-located with source files.

```bash
npm test              # run all tests
npm run test:watch    # watch mode
npm run test:coverage # with coverage report
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Jest** + **React Testing Library** + **MSW**

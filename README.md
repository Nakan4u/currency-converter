# Currency Converter

Simple currency converter built with React, TypeScript, and Vite.

## Live Demo

https://nakan4u.github.io/currency-converter/

## Getting Started

Create an environment file with your API key:

```
cp .env.example .env.local
```

Edit `.env.local` and set:

```
VITE_CURRENCY_API_KEY=your_api_key_here
```

Install dependencies:

```
pnpm install
```

Start the dev server:

```
pnpm dev
```

Build for production:

```
pnpm build
```

## Notes

- The app validates input, prevents invalid submissions, and displays inline errors.
- API errors are surfaced in the UI with a retry option for the currency list.


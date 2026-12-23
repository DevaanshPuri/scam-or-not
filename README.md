# SCAM OR NOT?

An interactive cybersecurity awareness game that helps people identify phishing emails and practice safer decisions.

[Play SCAM OR NOT? online](https://devaanshpuri.github.io/scam-or-not/)

Each game contains ten rounds. Choose which of two simulated emails is fraudulent, then explore the annotated warning signs and practical safety advice.

## Features

- 60 curated email scenarios across Easy, Medium and Hard difficulties.
- Randomized email pairs, scoring and streak bonuses.
- Optional countdown mode and a review of missed answers.
- Responsive interface with local progress and personal best scores.

All email addresses, links, and attachments are fictional simulations. The application works entirely in the browser.

## Getting started

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Build the production site:

```sh
npm run build
```

The generated `dist/` directory can be uploaded to a static hosting provider.

## Tests

The browser tests use Playwright and require Google Chrome installed. Start the development server on port 5190:

```sh
npm run dev -- --port 5190
```

In a second terminal:

```sh
npm test
```

To run the mobile touch tests in Chromium and WebKit, install Playwright's
WebKit browser once and then run:

```sh
npx playwright-core install webkit
npm run test:mobile
```

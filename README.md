# Cypress E2E Testing Assignment – Software Testing Course

## Project Overview

This project contains end‑to‑end tests written with Cypress for the [SauceDemo](https://www.saucedemo.com) website.  
It covers:

- **Task 1:** UI functional tests (login, navigation, form submission)
- **Task 2:** Assertions (visible, text, attribute, negative), aliases, custom commands, and `beforeEach` hooks
- Bonus tasks (visibility, dropdown, logout, screenshot)

## How to Run the Tests

### Prerequisites

- Node.js (v14+)
- npm

### Setup

1. Clone this repository:  
   `git clone <your-repo-url>`
2. Install dependencies:  
   `npm install`

### Run all tests (headless mode)

```bash
npx cypress run
```

Taha Amir [FA22-BSE-146]

One thing I found difficult was understanding how Cypress handles asynchronous commands. Unlike traditional testing tools, Cypress queues commands and does not return promises. I initially tried to use `await` and got errors. After reading the Cypress documentation, I learned to use `.then()` and to rely on Cypress’s built‑in retry‑ability. I also struggled with creating a custom command that could be reused across multiple test files – the solution was to place it inside `commands.js` and import it via `e2e.js`. Solving this made my tests much cleaner and more maintainable.\*

# SauceDemo Manual, UI Automation & API Testing

## Project Overview

This project demonstrates software testing skills through manual testing, bug reporting, UI automation, and API testing. The objective is to identify application defects and verify important user workflows.

## Application Under Test

[https://www.saucedemo.com/](https://www.saucedemo.com/)

Test credentials:
- Standard User: `standard_user`
- Password: `secret_sauce`
- Other test users: `locked_out_user`, `problem_user`, `performance_glitch_user`

## Tools and Technologies

- Manual Testing
- JavaScript
- Playwright
- Node.js and npm
- Git and GitHub
- ReqRes API
- GitHub Actions

## Project Structure

```text
saucedemo-testing-assignment/
│
├── .github/
│   └── workflows/
├── bug-reports/
│   └── screenshots/
├── test-plan/
│   ├── test-plan.md
│   └── test-cases.xlsx
├── tests/
│   ├── saucedemo.spec.js
│   └── api.spec.js
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Exuser-web/saucedemo-testing-assignment.git
```

### 2. Open the project folder

```bash
cd saucedemo-testing-assignment
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run all automated tests

```bash
npm test
```

## Automated UI Test Coverage

The Playwright UI tests cover:

1. Login page visibility
2. Successful login
3. Login with an invalid password
4. Login with empty credentials
5. Locked-out user login
6. Product sorting by price
7. Adding a product to the cart
8. Completing the checkout process

## API Test Coverage

API tests using Playwright cover:

1. GET request to retrieve users
2. POST request to create a user
3. Missing password validation
4. Non-existing user response (404)

API Base URL: [https://reqres.in](https://reqres.in)

## Manual Testing

Manual test cases cover login, product listing, product sorting, cart operations, and checkout.

The test plan and test cases are available in the `test-plan/` folder.

## Bug Reporting and Tracking

Bug reports and supporting screenshots are maintained in the `bug-reports/` folder. GitHub Issues are used to track reported defects.

## Test Execution Results

The current automated test suite contains **12 tests: 8 UI tests and 4 API tests**.

Latest local execution: **12 passed**.

Run `npm test` to execute the tests again.

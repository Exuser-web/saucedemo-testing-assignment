# SauceDemo Manual and Automation Testing Project

## Project Overview
This project focuses on manual testing, bug reporting, UI automation, and API testing.

## Application Under Test
https://www.saucedemo.com/

## Tools Used
- Manual Testing
- JavaScript
- Playwright
- Node.js
- Git and GitHub
- Reqres API
- GitHub Actions

## Project Structure
- test-plan/ – Test plan and manual test cases
- bug-reports/ – Bug reports and screenshots
- tests/ – Playwright UI and API automation tests
- .github/workflows/ – GitHub Actions workflow

## How to Run the Project

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project
```bash
cd saucedemo-testing-assignment
```

### 3. Install dependencies
```bash
npm install
```

### 4. Run all tests
```bash
npm test
```

## Automated UI Test Coverage
1. Login page visibility
2. Successful login
3. Invalid password
4. Empty credentials
5. Locked-out user
6. Product sorting
7. Add product to cart
8. Complete checkout

## API Test Coverage
1. GET users
2. POST create user
3. Missing password validation
4. Non-existing user response

## Manual Testing
Manual test cases cover login, product listing, sorting, cart, and checkout.

## Bug Tracking
Bug reports, screenshots, and GitHub Issues are maintained in this repository.

## Test Results
Test execution results will be updated after running the test suite.
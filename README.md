# Automated End-to-End Testing of an E-Commerce Website Using Cypress

## 1. Project Overview

This project focuses on automating important end-to-end test scenarios of an e-commerce website using Cypress and JavaScript.

The application selected for testing is **Tricentis Demo Web Shop**.

Website: https://demowebshop.tricentis.com/

## 2. Technologies Used

- Cypress 16.2.1
- JavaScript
- Node.js
- npm
- Visual Studio Code
- Git and GitHub

## 3. Test Scenarios

The project covers the following four test scenarios:

1. User Registration
2. User Login
3. Product Search and Product Details
4. Add Product to Shopping Cart

## 4. Project Structure

```text
software-testing-project/
│
├── cypress/
│   ├── e2e/
│   │   └── demowebshop.cy.js
│   └── support/
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## 5. How to Run the Project

**Step 1:** Install Node.js.

**Step 2:** Clone this repository.

**Step 3:** Open the project folder in CMD or VS Code.

**Step 4:** Install the required dependencies:

```bash
npm install
```

**Step 5:** Open Cypress:

```bash
npx cypress open
```

**Step 6:** Select E2E Testing, choose a browser, and run the test file.

To run tests in headless mode:

```bash
npx cypress run --spec "cypress/e2e/demowebshop.cy.js"
```

## 6. Project Objective

The main objective is to understand and implement automated software testing using Cypress, validate important e-commerce user activities, and reduce the need for repetitive manual testing.

## 7. Future Scope

- Additional negative test scenarios
- Checkout process testing
- Payment workflow testing
- Wishlist functionality testing
- Integration with CI/CD tools

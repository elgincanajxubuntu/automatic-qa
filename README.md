# ParaBank QA Automation Framework

A professional-grade testing suite for the ParaBank Fintech platform. This project demonstrates advanced automation techniques beyond simple UI clicks, focusing on reliability, data integrity, and error handling.

---

## Quick Start

To get this project running on your local machine, follow these steps:

### 1. Install Dependencies
```bash
npm install
2. Execution CommandsI have configured NPM Scripts in the package.json to make running tests simple and efficient:CommandActionPurposenpm run test:regUser RegistrationCreates a new unique user via random ID generation.npm run test:loginLogin RegressionVerifies dashboard access with existing credentials.npm run test:failNegative TestingMocks a Server 500 error to test UI resilience.npm run test:fullFull SuiteRuns all automated tests in headed mode.Technical ImplementationDynamic Data GenerationTo prevent "Username already exists" errors, the framework uses a math-based randomization strategy for account creation. This ensures the suite is idempotent, meaning it can be run multiple times in a row without manual data resets.Network Interception (Mocking)Instead of waiting for the server to break, we use Playwright's page.route to intercept network calls. This allows us to test "Edge Cases" that are difficult to trigger on a live server:Success Case: Validating 200 OK status codes on transfers.Failure Case: Injecting a 500 Internal Server Error to verify the UI displays a proper error message rather than crashing.Professional Scripting StandardsHeadless/Headed Support: Configured for both local visual debugging and headless CI/CD execution.Strict Mode Assertions: Utilizes specific text-based locators to handle complex pages with multiple similar elements.Project Structure/tests: Contains all .spec.js automation scripts.package.json: Manages dependencies and shortcut scripts.playwright.config.js: Global configuration for browser engines and test environment settings.Author: Elgin (QA Automation Engineer)
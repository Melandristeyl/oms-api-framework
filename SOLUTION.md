# Solution – OMS API Automation Framework

## 1. Overview

This project is an API automation framework built using CodeceptJS and a mock Express server. It demonstrates automated testing of an Order Management System (OMS) with full lifecycle coverage, including order creation, retrieval, and status updates.

The system is fully self-contained and runs locally with no external dependencies.

---

## 2. Approach

I designed a lightweight API automation framework using a mock server to simulate real-world OMS behavior. The goal was to focus on API validation, test coverage, and maintainability rather than UI interactions.

The framework uses:
- CodeceptJS for API automation
- Express.js for mock API creation
- TypeScript for type safety
- Node.js in-memory storage for state simulation

This allowed full control over test data and deterministic test execution.

---

## 3. Architecture

### Components

**Mock Server (Express)**
- Simulates OMS API behavior
- Handles order lifecycle operations
- Uses in-memory array for data persistence

**Test Layer (CodeceptJS)**
- Executes API tests via REST helper
- Handles request execution and assertions
- Supports reusable and data-driven test structures

**Test Execution Flow**
- Tests send HTTP requests to mock server
- Server processes and returns responses
- Assertions validate status codes and response payloads

---

## 4. Test Strategy

### Positive Testing
- Create order successfully
- Retrieve all orders
- Retrieve order by ID
- Update order status

### Negative Testing
- Reject order when customer is empty
- Reject order when items are zero or invalid

### Data-Driven Testing
- Implemented parameterized testing for invalid order payloads
- Reduced duplication and improved maintainability

---

## 5. Key Features Implemented

- REST API automation using CodeceptJS
- Fully mocked OMS API using Express
- Full order lifecycle simulation (Create → Retrieve → Update)
- Input validation on API layer
- In-memory data persistence for testing
- Data-driven testing for negative scenarios
- Strong response validation (status codes + payload assertions)

---

## 6. Challenges & Fixes

### Port Conflict Issue (EADDRINUSE)
Resolved by terminating existing Node.js processes using port 3000.

### CodeceptJS Configuration Issue
Resolved by ensuring correct configuration file usage (`--config codecept.conf.js`).

### Missing Endpoint Errors (404)
Resolved by implementing missing GET by ID and PUT status endpoints and restarting the mock server.

### Type Assertion Issue
Resolved by using Node.js assert module instead of unsupported CodeceptJS assertion helpers.

---

## 7. Improvements (Future Enhancements)

- Add schema validation using Joi or Zod
- Introduce JWT-based authentication simulation
- Add logging layer for API requests/responses
- Integrate CI/CD pipeline (GitHub Actions)
- Expand test coverage for edge cases and failure scenarios
- Introduce API client abstraction layer for better scalability

---

## 8. AI Usage and Prompting

During this assignment, I used AI tools (ChatGPT and Claude) to assist in structuring and accelerating development of the framework.

### Prompts used:

**Framework Design**
- “Help me design a lightweight API automation framework using CodeceptJS with a mock Express server.”

**Mock API Design**
- “How should I structure an Express mock OMS API with endpoints for create order, get by ID, and update status?”


**Data-Driven Testing**
- “How can I refactor duplicate negative tests into a data-driven approach in CodeceptJS?”

**Debugging**
- “Why am I getting EADDRINUSE port 3000 error on Windows and how do I fix it?”

- “How do I fix CodeceptJS assertion errors like assertEqual not existing on I?”


---

### How I used AI

- To guide initial framework structure
- To improve test coverage and identify missing edge cases
- To refactor tests into a data-driven approach
- To debug runtime and configuration issues
- To improve documentation clarity and structure

---

### My contribution

Although AI assisted in guidance, I:
- Implemented all code manually
- Designed and structured the final test suite
- Built and configured the mock API server
- Debugged issues locally and ensured stable execution
- Made final architectural and testing decisions

---

## 9. Conclusion

This framework demonstrates a complete API automation solution for an OMS system with full lifecycle coverage, including creation, retrieval, update, validation, and negative testing.

It is designed to be simple, maintainable, and fully executable in a local environment, making it suitable for CI/CD integration and future scalability.
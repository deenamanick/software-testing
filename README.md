# Wallet API Testing Lab 🛡️

This is a learning project designed to teach software testing principles using Node.js and Express.

## Project Goal
Learn to read, run, break, and fix tests. Students must explore the codebase and complete the missing parts to ensure the application is robust.

## Testing Stages

### Stage 1 – Unit tests
Tests individual functions in `walletService.js`.
Run with: `npm run test:unit`

### Stage 2 – Integration tests
Tests how different parts of the application (routes + service + store) work together.
Run with: `npm run test:integration`

### Stage 3 – Smoke tests
Basic end-to-end tests to ensure the main features work after deployment.
Run with: `npm start` (in one terminal) and `npm run smoke` (in another)

## Student Challenges 🚀

1. **Complete the Unit Tests**: Open `tests/unit.walletService.test.js` and implement the TODO cases.
2. **Fix the Integration Test**: Open `tests/integration.api.test.js` and complete the assertions for the deposit test.
3. **Handle Edge Cases**: The `withdraw` function in `walletService.js` doesn't check for insufficient funds. Fix it and write a test for it!
4. **Validation**: Improve the user creation validation.
5. **Coverage**: Run `npm test`. **Students: Increase coverage above 80%.** Observe how adding tests changes the report.
6. **Linting**: Run `npm run lint`. Fix any warnings or errors found.

## Code Explanation 📖

### `src/store.js` - The Data Layer
```javascript
const store = {
  users: {}, // { userId: { id, balance } }
  
  clear() {
    this.users = {};
  }
};
```
- **Line 1-2**: Initializes a `store` object with a `users` property. This is a dictionary where keys are User IDs and values are objects containing ID and balance.
- **Line 4-6**: A helper method `clear()` that resets the `users` object. This is critical for **test isolation**, ensuring one test doesn't affect another.
- **Line 9**: Exports the object so it can be shared across the app.

### `src/walletService.js` - The Business Logic Layer
```javascript
const walletService = {
  createUser(userId) {
    if (store.users[userId]) {
      throw new Error('User already exists');
    }
    // TODO: improve validation (e.g., check if userId is empty or too short)
    store.users[userId] = { id: userId, balance: 0 };
    return store.users[userId];
  },

  deposit(userId, amount) {
    if (!store.users[userId]) {
      throw new Error('User not found');
    }
    if (amount <= 0) {
      throw new Error('Amount must be positive');
    }
    store.users[userId].balance += amount;
    return store.users[userId].balance;
  },

  withdraw(userId, amount) {
    if (!store.users[userId]) {
      throw new Error('User not found');
    }
    // TODO for students: handle edge case where amount is greater than balance
    store.users[userId].balance -= amount;
    return store.users[userId].balance;
  }
};
```
- **Line 1**: Imports the shared `store`.
- **Line 4-12 (`createUser`)**: Checks if a user exists (Line 5-7). If not, creates a new user object with a `0` balance (Line 10).
- **Line 14-23 (`deposit`)**: Ensures the user exists (Line 15) and the amount is positive (Line 18). Updates the balance in the store (Line 21).
- **Line 25-31 (`withdraw`)**: **Intentional Flaw Area.** Currently subtracts funds (Line 29) without checking if the user has enough money.

### `src/routes.js` - The API Layer
```javascript
router.post('/users', (req, res) => {
  try {
    const { userId } = req.body;
    const user = walletService.createUser(userId);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
```
- **Line 11**: Extracts `userId` from the request body.
- **Line 12**: Calls the service to create the user.
- **Line 13**: Returns `201 Created` status with the user object.
- **Line 15**: If the service throws an error (e.g., user exists), returns `400 Bad Request`.

### `src/app.js` - The Entry Point
```javascript
const app = express();
app.use(express.json());
app.use('/api', routes);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Wallet API listening on port ${PORT}`);
  });
}
```
- **Line 5**: Middleware to parse JSON bodies in incoming requests.
- **Line 9**: Mounts all routes under the `/api` prefix (e.g., `GET /api/health`).
- **Line 11-16**: This block checks if the file is being run directly. If it is, it starts the server. This allows tests to import `app` without starting a server.

## Discussion Questions
- What is the difference between unit and integration testing?
- Why does code coverage matter? Is 100% coverage always necessary?
- What happens if a test fails in a real production environment?
- How would you integrate these tests into a CI/CD pipeline (e.g., GitHub Actions)?

## Experiment Section 🧪
- **Break it**: Change the logic in `walletService.js` (e.g., change `+=` to `-=`) and see which tests fail.
- **Validation**: Remove a check and observe if any tests catch it.
- **TDD**: Add a "Transfer" feature. Write the tests first, see them fail, then write the code!
# software-testing

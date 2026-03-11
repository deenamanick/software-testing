const walletService = require('../src/walletService');
const store = require('../src/store');

describe('WalletService Unit Tests', () => {
  beforeEach(() => {
    store.clear();
  });

  test('should create a new user', () => {
    const user = walletService.createUser('alice');
    expect(user.id).toBe('alice');
    expect(user.balance).toBe(0);
  });

  test('should deposit money into user wallet', () => {
    walletService.createUser('bob');
    const newBalance = walletService.deposit('bob', 100);
    expect(newBalance).toBe(100);
  });

  // TODO: Students - implement this test case
  test('should throw error when depositing negative amount', () => {
    // Write your test here
  });

  // TODO: Students - implement this test case
  test('should throw error when withdrawing from non-existent user', () => {
    // Write your test here
  });
});

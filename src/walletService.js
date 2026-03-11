const store = require('./store');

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
  },

  getBalance(userId) {
    if (!store.users[userId]) {
      throw new Error('User not found');
    }
    return store.users[userId].balance;
  }
};

module.exports = walletService;

const store = {
  users: {}, // { userId: { id, balance } }
  
  clear() {
    this.users = {};
  }
};

module.exports = store;

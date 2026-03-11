#!/bin/bash

BASE_URL="http://localhost:3000/api"

echo "🧪 Running Smoke Tests..."

# 1. Health check
echo "Check Health..."
curl -s $BASE_URL/health | grep OK

# 2. Create User
echo "Create User..."
curl -s -X POST -H "Content-Type: application/json" -d '{"userId":"smoke-user"}' $BASE_URL/users

# 3. Deposit
echo "Deposit..."
curl -s -X POST -H "Content-Type: application/json" -d '{"userId":"smoke-user", "amount": 500}' $BASE_URL/deposit

# 4. Check Balance
echo "Check Balance..."
curl -s $BASE_URL/balance/smoke-user

# TODO: Students - Extend this script to test a withdrawal
echo "Smoke Test Complete!"

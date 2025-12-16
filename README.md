
---

# Wallet Service (NestJS Take-Home Test)

A simple wallet service built with **NestJS** and **TypeScript**, implementing basic wallet operations with in-memory storage.
The goal of this project is to demonstrate **clean structure, API design, validation, idempotency, and business logic correctness**

---

## Features

* Create wallets
* Fund wallets
* Transfer funds between wallets
* Fetch wallet details with transaction history
* Input validation using DTOs
* Meaningful error handling
* Idempotent fund & transfer operations
* Simple unit tests
* In-memory storage (no database)

---

## Tech Stack

* **NestJS**
* **TypeScript**
* **Jest** (unit testing)
* **class-validator / class-transformer**

---

## Project Structure

```
src/
├── common/
│   └── errors/
│       └── app-error.ts
│
├── wallet/
│   ├── __tests__/
│   │   └── wallet.service.spec.ts
│   ├── dto/
│   │   ├── create-wallet.dto.ts
│   │   ├── fund-wallet.dto.ts
│   │   └── transfer-wallet.dto.ts
│   ├── entities/
│   │   ├── wallet.entity.ts
│   │   └── transaction.entity.ts
│   ├── wallet.controller.ts
│   ├── wallet.module.ts
│   ├── wallet.service.ts
│   └── wallet.store.ts
│
├── app.module.ts
└── main.ts
```

---

## SETUP

### 1. Install dependencies

```bash
npm install
```

### 2. Run the application

```bash
npm run start:dev
```

The server starts on:

```
http://localhost:3000
```

---

## API Endpoints

### Create Wallet

```
POST /wallets
```

```json
{
  "currency": "USD"
}
```

---

### Fund Wallet

```
POST /wallets/:id/fund
```

```json
{
  "amount": 100,
  "reference": "fund-001"
}
```

---

### Transfer Funds

```
POST /wallets/transfer
```

```json
{
  "fromWalletId": "wallet-id-1",
  "toWalletId": "wallet-id-2",
  "amount": 50,
  "reference": "transfer-001"
}
```

---

### Fetch Wallet Details

```
GET /wallets/:id
```

Returns:

* Wallet information
* Transaction history

---

## Idempotency

* Fund and transfer operations require a **unique `reference`**
* Duplicate references are rejected
* Prevents accidental double processing due to retries or network issues
* Implemented using an in-memory reference store

---

## Running Tests

```bash
npm run test
```

Tests cover:

* Wallet creation
* Funding
* Transfers
* Duplicate reference prevention

---

## Assumptions & Design Decisions

* **In-memory storage** is used for simplicity
* Currency is restricted to `USD`
* No authentication or authorization
* No persistence across restarts
* Idempotency is reference-based
* Focus is on correctness and clarity, not infrastructure

---

## Scaling to Production (High-Level Notes)

In a real production system:

* Replace in-memory store with PostgreSQL
* Use database transactions for atomic balance updates
* Add unique DB constraint on `reference` for idempotency
* Use Redis for idempotency keys and caching
* Apply optimistic or pessimistic locking on wallet rows
* Introduce authentication, rate limiting, and monitoring
* Add background processing for high-volume transfers

---

## Why This Approach

* Keeps the codebase readable and easy to reason about
* Avoids unnecessary abstractions
* Mirrors real-world wallet logic without overengineering
* Easy to extend or swap storage layer

---

## Submission Notes

* This repository intentionally omits environment configuration and database setup
* The focus is on API design, validation, and business logic
* In-memory storage is used as allowed by the task instructions

---

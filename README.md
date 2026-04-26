# CRUD REST API Template (TypeScript + Express + Prisma)

## Overview

Production-oriented REST API template menggunakan:

- TypeScript
- Express.js
- PostgreSQL
- Prisma ORM
- JWT Authentication (Access + Refresh Token)
- RBAC (`admin`, `user`)
- Zod validation
- Vitest (Unit + Integration)
- Scalar API Documentation
- ESLint + Prettier
- Husky + lint-staged
- Docker + Nginx (deployment-ready)
- Layered Architecture
- PNPM

---

# Tech Stack

## Runtime

- Node.js (LTS recommended)
- Express 5
- PostgreSQL
- Prisma
- Zod
- Pino + pino-http

## Quality Tooling

- ESLint (Flat Config)
- Prettier
- Husky
- lint-staged
- TypeScript strict mode

## Testing

- Vitest
- Supertest

---

# Project Structure

```bash
.
├── src/
├── tests/
├── prisma/
├── docker/
│
├── .env.example
├── .gitignore
├── .dockerignore
├── .editorconfig
├── .prettierrc
├── .npmrc
├── .nvmrc
│
├── package.json
├── pnpm-lock.yaml
│
├── tsconfig.json
├── tsconfig.test.json
├── eslint.config.js
├── vitest.config.ts
│
├── Dockerfile
├── docker-compose.yml
└── nginx.conf
```

---

# Source Layout

```bash
src/
├── app.ts
├── server.ts
│
├── config/
│   ├── env.ts
│   ├── db.ts
│   ├── logger.ts
│   └── scalar.ts
│
├── common/
│   ├── constants/
│   ├── errors/
│   ├── utils/
│   └── types/
│
├── middlewares/
│   ├── auth.middleware.ts
│   ├── role.middleware.ts
│   ├── validate.middleware.ts
│   └── error.middleware.ts
│
└── modules/
    ├── auth/
    ├── users/
    ├── posts/
    └── comments/
```

---

## Feature Module Pattern

Each module follows:

```bash
auth/
├── auth.controller.ts
├── auth.service.ts
├── auth.repository.ts
├── auth.schema.ts
├── auth.routes.ts
├── auth.types.ts
└── auth.constants.ts
```

---

# Testing Structure

All tests are located in root-level `tests/`.

```bash
tests/
├── setup.ts
│
├── unit/
│   ├── auth/
│   ├── users/
│   ├── posts/
│   └── comments/
│
├── integration/
│   ├── auth/
│   ├── posts/
│   └── comments/
│
├── fixtures/
└── helpers/
```

## Why root tests?

- Clear separation application vs test code
- Better for enterprise-style repos
- Cleaner source folder
- Good fit for unit + integration split

---

# TypeScript Configuration

## tsconfig strategy

We use two configs:

## `tsconfig.json`

Used for:

- app source
- production build

Excludes:

- tests
- dist

---

## `tsconfig.test.json`

Used for:

- Vitest
- test type-checking

Includes:

- src
- tests
- vitest.config.ts

---

# Path Alias

```ts
import { logger } from '@/config/logger';
```

Configured in:

- tsconfig
- vitest

---

# Interface vs Type Strategy

Rule used in this project:

## Use `type` for data shapes

```ts
export type CreateUserDto = {
  email: string;
  password: string;
};
```

## Use `interface` for contracts

```ts
export interface UserRepository {
  findById(id: number): Promise<User | null>;
}
```

Guideline:

```txt
Data shape -> type
Abstraction contract -> interface
```

Interfaces are co-located inside modules, not placed in a global `interfaces/` folder.

---

# Authentication Plan

Implemented architecture target:

- Register
- Login
- Access Token
- Refresh Token Rotation
- Role-Based Access (`admin`, `user`)
- Password hashing with bcrypt
- Ownership authorization

---

# Database Models

Initial entities:

- Users
- Posts
- Comments

Relations:

- User has many Posts
- User has many Comments
- Post has many Comments

Admin:

- manage all resources

User:

- manage owned resources only

---

# Prisma

```bash
prisma/
├── schema.prisma
├── migrations/
└── seed.ts
```

Init:

```bash
pnpm prisma init
```

Migration:

```bash
pnpm prisma migrate dev --name init
```

---

# Install

```bash
pnpm install
```

---

# Development

```bash
pnpm dev
```

---

# Scripts

## Development

```bash
pnpm dev
```

## Build

```bash
pnpm build
pnpm start
```

## Lint

```bash
pnpm lint
```

## Format

```bash
pnpm format
```

## Typecheck

```bash
pnpm typecheck
pnpm typecheck:test
```

---

# Testing

Run all:

```bash
pnpm test
```

Unit:

```bash
pnpm test:unit
```

Integration:

```bash
pnpm test:integration
```

Coverage:

```bash
pnpm test:coverage
```

---

# Vitest Notes

Config decisions:

- `pool: forks` for Prisma-safe integration tests
- coverage thresholds:

```txt
lines:80
functions:80
branches:70
statements:80
```

---

# ESLint

Includes:

- typed linting
- explicit function return types
- no-floating-promises
- await safety
- Vitest plugin rules
- Prettier integration

Important rules:

```txt
@typescript-eslint/no-floating-promises
@typescript-eslint/await-thenable
@typescript-eslint/explicit-function-return-type
```

---

# Prettier

Current configuration:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf",
  "bracketSpacing": true,
  "quoteProps": "as-needed"
}
```

---

# Husky

## pre-commit

Runs:

- lint-staged
- auto-fix
- prettier formatting

Hook:

```sh
pnpm lint-staged
```

---

## pre-push

Runs:

```sh
pnpm test:run
```

Blocks push if tests fail.

---

# lint-staged

```json
{
  "*.{ts}": ["eslint --fix", "prettier --write"],
  "*.{json,md,yml,yaml}": ["prettier --write"]
}
```

---

# Logging

Using:

- Pino
- pino-http

Purpose:

- structured logs
- request logging
- production observability

Morgan intentionally replaced.

---

# Environment

Create `.env`

```env
PORT=3000

DATABASE_URL=
DATABASE_TEST_URL=

JWT_SECRET=
REFRESH_SECRET=

NODE_ENV=development
```

Never commit `.env`.

Commit `.env.example`.

---

# Security Middleware

Planned:

- Helmet
- CORS
- Rate limiting
- Input validation (Zod)

---

# API Documentation

Using Scalar API Reference.

Package:

```bash
pnpm add @scalar/express-api-reference
```

---

# Docker (Planned)

Files:

```bash
Dockerfile
docker-compose.yml
nginx.conf
```

Target:

- VPS
- Docker
- Nginx reverse proxy

---

# Production Readiness Checklist

```txt
[x] Type safety
[x] Testing strategy
[x] Auth design
[x] Validation
[x] Logging
[x] Docker-ready structure
[x] Deployment target
[x] Security middleware plan
[ ] CI/CD pipeline (later)
[ ] Observability (later)
```

---

# Architecture Notes

Repository layer is intentionally kept even with Prisma to preserve:

- separation of concerns
- testability
- business logic isolation

Layers:

```txt
Controller
↓
Service
↓
Repository
↓
Prisma
```

---

# Recommended Node Version

Use `.nvmrc`

```bash
22
```

(or current LTS)

---

# Package Manager

Project uses PNPM.

Required:

```bash
pnpm install
```

Optional `.npmrc`

```ini
auto-install-peers=true
strict-peer-dependencies=false
shamefully-hoist=true
```

---

# Future Improvements

Potential additions later:

- GitHub Actions CI
- Docker multi-stage hardening
- Testcontainers for PostgreSQL tests
- Import boundary linting
- Security eslint plugin
- OpenTelemetry / metrics

---

# Author Notes

This template intentionally avoids early overengineering:

Not included yet:

- DDD layers
- Generic repositories
- Global interfaces folder
- Premature abstractions

Goal:

Start clean, scale intentionally.

---

## Status

Current template foundation is considered:

**Production-oriented starter template**

Ready to continue implementation for:

- Auth module
- CRUD modules
- Prisma schema
- Docker setup
- Deployment

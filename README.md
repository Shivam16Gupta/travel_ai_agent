# Travel Agent Backend Scaffold Structure

This document defines the initial backend directory structure for the v1 AI-enabled travel agent app. The backend is designed as a **NestJS + TypeScript modular monolith** with PostgreSQL, Redis, Prisma, RAG scaffolding, and future MCP readiness.

## Goals of this structure

- Keep travel transactions deterministic.
- Keep AI orchestration isolated from booking and payment authority.
- Support future RAG implementation.
- Preserve a low-friction path for future MCP adoption without rewriting the backend stack.
- Make the project easy to reproduce locally in VS Code and commit incrementally to GitHub.

## Recommended root structure

```text
travel-agent-backend/
├── README.md
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── nest-cli.json
├── .env.example
├── .gitignore
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seeds/
├── test/
│   ├── app.e2e-spec.ts
│   ├── jest-e2e.json
│   └── helpers/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── config/
│   │   ├── app.config.ts
│   │   ├── auth.config.ts
│   │   ├── database.config.ts
│   │   ├── redis.config.ts
│   │   ├── ai.config.ts
│   │   ├── env.validation.ts
│   │   └── configuration.module.ts
│   ├── common/
│   │   ├── approval/
│   │   │   ├── approval.service.ts
│   │   │   ├── approval.interface.ts
│   │   │   └── approval.types.ts
│   │   ├── dto/
│   │   │   ├── api-response.dto.ts
│   │   │   └── pagination.dto.ts
│   │   ├── errors/
│   │   │   ├── app.error.ts
│   │   │   ├── error-codes.ts
│   │   │   └── domain.error.ts
│   │   ├── filters/
│   │   │   └── global-exception.filter.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── idempotency/
│   │   │   ├── idempotency.service.ts
│   │   │   ├── idempotency.interface.ts
│   │   │   └── idempotency.constants.ts
│   │   ├── interceptors/
│   │   │   ├── request-id.interceptor.ts
│   │   │   └── response-mapping.interceptor.ts
│   │   ├── logging/
│   │   │   ├── logger.service.ts
│   │   │   └── logger.interface.ts
│   │   ├── types/
│   │   │   ├── request-context.type.ts
│   │   │   └── api-error.type.ts
│   │   └── utils/
│   │       ├── date.util.ts
│   │       └── string.util.ts
│   ├── database/
│   │   ├── prisma.module.ts
│   │   ├── prisma.service.ts
│   │   └── repositories/
│   ├── jobs/
│   │   ├── jobs.module.ts
│   │   ├── job.types.ts
│   │   └── processors/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── dto/
│   │   │   │   ├── login.dto.ts
│   │   │   │   ├── register.dto.ts
│   │   │   │   └── refresh-token.dto.ts
│   │   │   ├── interfaces/
│   │   │   │   └── auth-token-payload.interface.ts
│   │   │   └── tests/
│   │   ├── search/
│   │   │   ├── search.module.ts
│   │   │   ├── search.controller.ts
│   │   │   ├── search.service.ts
│   │   │   ├── dto/
│   │   │   │   ├── search-flights.dto.ts
│   │   │   │   └── search-hotels.dto.ts
│   │   │   ├── interfaces/
│   │   │   │   ├── flight-search-result.interface.ts
│   │   │   │   └── hotel-search-result.interface.ts
│   │   │   └── tests/
│   │   ├── booking/
│   │   │   ├── booking.module.ts
│   │   │   ├── booking.controller.ts
│   │   │   ├── booking.service.ts
│   │   │   ├── policies/
│   │   │   │   └── booking-action.policy.ts
│   │   │   ├── interfaces/
│   │   │   │   └── booking-status.interface.ts
│   │   │   └── tests/
│   │   ├── payment/
│   │   │   ├── payment.module.ts
│   │   │   ├── payment.controller.ts
│   │   │   ├── payment.service.ts
│   │   │   ├── policies/
│   │   │   │   └── payment-action.policy.ts
│   │   │   ├── interfaces/
│   │   │   │   └── payment-status.interface.ts
│   │   │   └── tests/
│   │   ├── itinerary/
│   │   │   ├── itinerary.module.ts
│   │   │   ├── itinerary.controller.ts
│   │   │   ├── itinerary.service.ts
│   │   │   ├── dto/
│   │   │   └── tests/
│   │   ├── emergency/
│   │   │   ├── emergency.module.ts
│   │   │   ├── emergency.controller.ts
│   │   │   ├── emergency.service.ts
│   │   │   ├── dto/
│   │   │   └── tests/
│   │   ├── places/
│   │   │   ├── places.module.ts
│   │   │   ├── places.controller.ts
│   │   │   ├── places.service.ts
│   │   │   ├── dto/
│   │   │   └── tests/
│   │   ├── notifications/
│   │   │   ├── notifications.module.ts
│   │   │   ├── notifications.service.ts
│   │   │   ├── interfaces/
│   │   │   └── tests/
│   │   ├── ai/
│   │   │   ├── ai.module.ts
│   │   │   ├── ai.service.ts
│   │   │   ├── orchestration/
│   │   │   │   └── ai-orchestrator.service.ts
│   │   │   ├── contracts/
│   │   │   │   ├── tool-registry.interface.ts
│   │   │   │   ├── travel-search-tool.interface.ts
│   │   │   │   ├── itinerary-lookup-tool.interface.ts
│   │   │   │   ├── emergency-lookup-tool.interface.ts
│   │   │   │   └── places-recommendation-tool.interface.ts
│   │   │   └── tests/
│   │   ├── retrieval/
│   │   │   ├── retrieval.module.ts
│   │   │   ├── retrieval.service.ts
│   │   │   ├── interfaces/
│   │   │   │   └── retrieval-service.interface.ts
│   │   │   └── tests/
│   │   ├── provider-adapters/
│   │   │   ├── provider-adapters.module.ts
│   │   │   ├── flights/
│   │   │   │   └── flight-provider.adapter.ts
│   │   │   ├── hotels/
│   │   │   │   └── hotel-provider.adapter.ts
│   │   │   ├── payments/
│   │   │   │   └── payment-gateway.adapter.ts
│   │   │   ├── maps/
│   │   │   │   └── maps-provider.adapter.ts
│   │   │   ├── places/
│   │   │   │   └── places-provider.adapter.ts
│   │   │   └── notifications/
│   │   │       └── notification-provider.adapter.ts
│   │   └── protocol-adapters/
│   │       └── mcp-bridge/
│   │           ├── mcp-bridge.module.ts
│   │           ├── mcp-bridge.adapter.ts
│   │           └── README.md
│   └── health/
│       ├── health.module.ts
│       ├── health.controller.ts
│       └── health.service.ts
└── docs/
    ├── architecture-notes.md
    ├── api-conventions.md
    └── local-setup.md
```

## Why this structure works

- `src/modules/` contains business domains and integration modules, which keeps the modular monolith explicit and maintainable.[cite:336][cite:283]
- `src/common/` centralizes cross-cutting concerns such as logging, guards, error handling, approval, and idempotency so domain modules stay cleaner.[cite:296]
- `src/modules/protocol-adapters/mcp-bridge/` is only a placeholder seam so future MCP adoption can wrap internal tool contracts without forcing a rewrite of the backend stack.[cite:302][cite:307]
- `src/modules/ai/contracts/` keeps AI-facing tools stable and internal first, which is a safer foundation for later RAG and MCP exposure.[cite:304][cite:327]
- `prisma/` cleanly anchors PostgreSQL schema evolution and migration history for a project that will grow in transactional complexity.[cite:333]

## Build order to follow locally

1. Create the root NestJS project and base config files.
2. Add `src/common/`, `src/config/`, `src/database/`, and `src/jobs/`.
3. Add `health/` and `auth/` first so the app can boot and authenticate early.
4. Add remaining domain module folders as scaffolds only.
5. Add Prisma schema placeholders and Redis boundary services.
6. Add AI, retrieval, and MCP bridge placeholders last in the first scaffold phase.

## Suggested local setup flow

- Open VS Code in `travel-agent-backend/`.
- Initialize the NestJS project first.
- Recreate the folders from this README exactly or with only minor naming adjustments.
- Commit in small steps: `init project`, `add common infrastructure`, `add auth+health`, `add module scaffolds`, `add prisma+redis boundaries`, `add ai/retrieval placeholders`.

## Git guidance

Suggested commit sequence:

- `chore: initialize nestjs backend scaffold`
- `chore: add shared config logging error handling`
- `feat: add auth and health module skeleton`
- `chore: add travel domain module scaffolds`
- `chore: add prisma and redis service boundaries`
- `chore: add ai retrieval and mcp bridge placeholders`

## Notes

- Do not implement real provider integrations in the first step.
- Do not expose MCP endpoints yet.
- Do not implement full booking or payment logic yet.
- Keep AI non-authoritative and route all future transactional actions through booking/payment services.

# How to use it locally
Download and extract the archive.

Open the extracted travel-agent-backend folder in VS Code.

Run npm install.

Copy .env.example to .env.

Start PostgreSQL and Redis locally.

Run npx prisma generate.

Run npm run start:dev.
# Greptile Review Rules

## TypeScript Rules

1. Do not use `any`.
   - Always use explicit types or generics.
   - If the type is unknown, use `unknown` instead.

2. All shared types must be defined in a dedicated file.
   - Types should live in files like:
     src/types/index.ts
     src/types/user.types.ts

3. Avoid inline complex types inside components or functions.

Example (correct):

import { User } from "@/types/user.types"

Example (incorrect):

const user: { id: number; name: string } = {...}

## Constants Rules

1. Numeric values or magic numbers should not be written directly in the code.

Example (incorrect):

if (retryCount > 3)

Example (correct):

const MAX_RETRIES = 3

2. Constants must be stored in dedicated files.

Example:

src/constants/index.ts
src/constants/api.constants.ts
src/constants/config.constants.ts

3. Constants should be written in UPPER_CASE.

## Code Quality Rules

1. Avoid console.log in production code.
2. Prefer `const` over `let`.
3. Functions should be small and have a single responsibility.
4. Avoid deeply nested logic.

## Review Priorities

When reviewing a Pull Request, prioritize:

1. Type safety
2. Proper separation of constants and types
3. Code readability
4. Avoiding anti-patterns

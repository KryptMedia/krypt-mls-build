# S3K React + Next.js 16 Template

A production-ready [Next.js 16](https://nextjs.org) template with a scalable folder architecture, TypeScript, Tailwind CSS, and best practices for building modern web applications.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [Shadcn/ui](https://ui.shadcn.com/)
- **Fonts:** [Geist](https://vercel.com/font) (via `next/font`)
- **Linting:** [ESLint](https://eslint.org/)
- **Formatting:** [Prettier](https://prettier.io/)
- **Bundler:** [Turbopack](https://turbo.build/pack) (default in Next.js 16)

## What's New in Next.js 16

- **`proxy.ts`** - Replaces `middleware.ts` for handling request interception at the network boundary.
- **Turbopack (Stable)** - Default bundler with 5-10x faster Fast Refresh and 2-5x faster builds.
- **React 19** - Full support for React 19 features.
- **Node.js 20.9+** - Minimum required version.

> **Migration Note:** If migrating from Next.js 15, rename `middleware.ts` to `proxy.ts` and the exported function from `middleware` to `proxy`.

---

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm (recommended), yarn, or bun

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd s3k-nextjs-16-template

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Script                 | Description                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start development server with Turbopack |
| `npm run build`        | Create optimized production build       |
| `npm run start`        | Start production server                 |
| `npm run lint`         | Run ESLint for code quality checks      |
| `npm run format:check` | Check code formatting with Prettier     |
| `npm run format:fix`   | Fix code formatting with Prettier       |

---

## Project Structure

```
src/
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Auth route group (login, signup)
│   ├── (public)/                     # Public pages (home, about, contact)
│   ├── (private)/                    # Protected pages (dashboard, account)
│   ├── api/                          # API routes
│   ├── layout.tsx                    # Root layout
│   ├── not-found.tsx                 # 404 page
│   └── globals.css                   # Global styles
│
├── components/
│   ├── ui/                           # Shadcn UI components
│   ├── shared/                       # Reusable components (header, footer, logo)
│   ├── features/                     # Feature-specific components (auth, user)
│   ├── layouts/                      # Layout components (main, dashboard, auth)
│   └── forms/                        # Form components (form-field, submit-button)
│
├── lib/
│   ├── data/                         # Data fetching layer + mock data
│   ├── actions/                      # Server Actions
│   ├── validators/                   # Form validation schemas
│   └── utils.ts                      # Utility functions
│
├── hooks/                            # Custom React hooks
├── types/                            # TypeScript type definitions
├── config/                           # App configuration (site, navigation)
├── constants/                        # Constants (routes, messages)
├── providers/                        # React context providers
├── services/                         # External service integrations
├── styles/                           # Additional styles
├── __tests__/                        # Test files
│
└── proxy.ts                          # Next.js 16 Proxy (replaces middleware)
```

### Route Groups

| Route Group | Purpose                       | Layout            |
| ----------- | ----------------------------- | ----------------- |
| `(auth)`    | Authentication pages          | Centered, minimal |
| `(public)`  | Public-facing pages           | Header + Footer   |
| `(private)` | Protected/authenticated pages | Dashboard sidebar |

> Route groups (folders in parentheses) organize routes without affecting the URL structure.

---

## Creating New Components

| Type    | Location                             | Purpose                      |
| ------- | ------------------------------------ | ---------------------------- |
| Shared  | `src/components/shared/`             | Reusable across the app      |
| Feature | `src/components/features/<feature>/` | Specific to a domain/feature |
| UI      | `src/components/ui/`                 | Shadcn components            |
| Layout  | `src/components/layouts/`            | Page layout wrappers         |

**Adding Shadcn components:**

```bash
npx shadcn@latest add <component-name>
```

**Remember:** Add new components to the barrel export (`index.ts`) in each folder.

---

## Creating New Pages

| Page Type | Location                            | Inherits Layout From   |
| --------- | ----------------------------------- | ---------------------- |
| Public    | `src/app/(public)/<page>/page.tsx`  | `(public)/layout.tsx`  |
| Protected | `src/app/(private)/<page>/page.tsx` | `(private)/layout.tsx` |
| Auth      | `src/app/(auth)/<page>/page.tsx`    | `(auth)/layout.tsx`    |

---

## Creating Server Actions

**Location:** `src/lib/actions/`

1. Create a new file with `"use server"` directive at the top
2. Export async functions that accept `FormData`
3. Add to barrel export in `src/lib/actions/index.ts`

---

## Making API Calls with Clerk Authentication

This template includes a pre-configured axios client that automatically attaches Clerk bearer tokens to protected API requests.

**Location:** `src/services/api-client.ts`

### Public API Calls (No Auth)

```tsx
import { publicApi } from "@/services";

const response = await publicApi.get("/public/endpoint");
```

### Protected API Calls (With Clerk Token)

```tsx
"use client";

import { useAuth } from "@clerk/nextjs";
import { createAuthenticatedApi } from "@/services";

export function MyComponent() {
  const { getToken } = useAuth();

  const fetchProtectedData = async () => {
    const api = createAuthenticatedApi(getToken);
    const response = await api.get("/protected/data");
    return response.data;
  };

  const createResource = async (data: CreateResourceDto) => {
    const api = createAuthenticatedApi(getToken);
    const response = await api.post("/protected/resource", data);
    return response.data;
  };

  // ...
}
```

### Using with React Query / SWR

```tsx
"use client";

import { useAuth } from "@clerk/nextjs";
import { createAuthenticatedApi } from "@/services";
import useSWR from "swr";

export function useProtectedData() {
  const { getToken } = useAuth();

  return useSWR("/protected/data", async (url) => {
    const api = createAuthenticatedApi(getToken);
    const response = await api.get(url);
    return response.data;
  });
}
```

### Server-Side API Calls

For server components or server actions, use Clerk's `auth()` function:

```tsx
import { auth } from "@clerk/nextjs/server";
import axios from "axios";

export async function getServerData() {
  const { getToken } = await auth();
  const token = await getToken();

  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/protected/data`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}
```

---

## Removing Unused Template Code

### Remove Mock Data

```bash
rm -rf src/lib/data/mock/
```

### Remove Example Feature Components

```bash
rm -rf src/components/features/auth/
rm -rf src/components/features/user/
```

### Remove Example Pages

```bash
rm -rf src/app/(public)/about/
rm -rf src/app/(public)/contact/
rm -rf src/app/(private)/settings/
```

### Remove Example Types & Data

```bash
rm src/types/product.ts
rm src/lib/data/products.ts
rm src/lib/actions/product.ts
```

### Remove Unused Hooks

```bash
rm src/hooks/use-local-storage.ts
```

**Important:** Update barrel exports (`index.ts`) after removing files.

---

## Environment Variables

```bash
cp .env.local.example .env.local
```

| Variable                           | Description                       | Required |
| ---------------------------------- | --------------------------------- | -------- |
| `NEXT_PUBLIC_APP_URL`              | Application URL                   | Yes      |
| `NEXT_PUBLIC_NEXT_API_URL`         | Next.js API base URL (api routes) | Yes      |
| `NEXT_PUBLIC_API_BASE_URL`         | External API base URL (FastAPI)   | Yes      |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`| Clerk publishable key             | Yes      |
| `CLERK_SECRET_KEY`                 | Clerk secret key                  | Yes      |
| `DATABASE_URL`                     | Database connection string        | No       |
| `AUTH_SECRET`                      | Authentication secret key         | No       |

Generate `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

---

## Learn More

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [Next.js 16 Blog Post](https://nextjs.org/blog/next-16)
- [Proxy File Convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
- [App Router Documentation](https://nextjs.org/docs/app)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)

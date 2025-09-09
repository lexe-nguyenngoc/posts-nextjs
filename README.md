# Hi! Blog

A sample blog built with Next.js (App Router) + Prisma + SQLite.

## 1) Requirements

- Node.js **v22.19.0**
- npm

> Check versions:

```bash
node -v
npm -v
```

## 2) Environment Variables

Create a **`.env.local`** file in the project root with the following (for local/dev):

```env
# SQLite (the file will live inside the prisma/ folder)
DATABASE_URL="file:./dev.db"

# Required for Auth.js
AUTH_SECRET="dP9xP0dV0t2y8DWDL+B6LK3ZsoOfiaXKJjpWZRlR3KM="

# Public domain of the app (local)
NEXT_PUBLIC_DOMAIN_NAME="http://localhost:3000"
```

> Notes:
>
> - `DATABASE_URL` points to the SQLite file. You can rename it (e.g., `file:./app.db`) if you prefer.
> - Replace `AUTH_SECRET` with a random value for real deployments.

## 3) Install & Initialize

```bash
# Install dependencies
npm install

# Generate Prisma Client from the schema
npx prisma generate
```

## 4) Run the Project

```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

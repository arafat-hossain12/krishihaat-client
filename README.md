# KrishiHaat — Client

**KrishiHaat** is a farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups (operators) list upcoming harvest batches, buyers pre-order kilograms and pay in BDT through the SSLCommerz sandbox, and admins manage crops, operators and transactions.

- **Live site:** https://krishihaat-client.vercel.app *(update after deploy)*
- **Server repo:** https://github.com/arafat-hossain12/krishihaat-server
- **Live API:** https://krishihaat-server.onrender.com *(update after deploy)*

## Credentials
| Role | Email | Password |
|---|---|---|
| Admin | `ahrakib3@gmail.com` | `Ahmed12` |
| Operator (verified) | `ahrakib672@gmail.com` | `Operator123` |
| User (buyer) | `ahrakib63@gmail.com` | `Customer123` |

## Key features
- Three roles with protected dashboards; a wrong role is sent to its own dashboard. Reloading any page keeps you logged in.
- Email/password and Google login (BetterAuth + MongoDB adapter).
- Home page with a framer-motion hero, six latest open batches, "How it works" and a seasonal harvest calendar.
- **Harvest Batches** page: search, category, district and sort, all stored in URL query params and executed on the server; 9 per page with Prev / Next and page numbers; page resets to 1 when a filter changes.
- Pre-order flow with a server-calculated total, confirmation modal and SSLCommerz sandbox payment; success, fail, cancel and "sold out, refund pending" result pages.
- Operator dashboard: add / edit / delete batches, status flow (dispatch, deliver, cancel), per-batch orders and revenue.
- Admin dashboard: crop CRUD, operator verification, all batches, transactions and charts (revenue by category, paid orders per month).
- **AI feature (Google Gemini):** the *AI Assistant* page (navbar) answers buyer questions using the real open batches from the database, and operators can generate a batch description with "Write with AI". The Gemini key lives only on the server.
- Toast messages, confirmation modals, loading skeletons, empty states, `loading.tsx`, `not-found.tsx`, dark / light mode.

## npm packages
next, react, better-auth, mongodb, jsonwebtoken, framer-motion, react-hot-toast, react-icons, recharts, tailwindcss, daisyui

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Environment variables
See `.env.example`. `JWT_SECRET` must match the server. `NEXT_PUBLIC_API_URL` is the server URL.

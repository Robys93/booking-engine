# Booking Engine — Next.js 14 + Octorate API

White-label booking engine per strutture ricettive con integrazione Octorate via OAuth 2.0.

## Setup

```bash
cp .env.local.example .env.local   # compila le credenziali
npm install
npm run dev
```

## Variabili d'ambiente

| Variabile | Descrizione |
|---|---|
| `USE_MOCK=true` | Usa dati mock, non chiama Octorate |
| `OCTORATE_CLIENT_ID` | OAuth 2.0 client ID |
| `OCTORATE_CLIENT_SECRET` | OAuth 2.0 client secret |
| `OCTORATE_BASE_URL` | `https://api.octorate.com` |
| `OCTORATE_PROPERTY_ID` | ID proprietà in Octorate |
| `OCTORATE_PORTAL_ID` | ID portale registrato |
| `NEXT_PUBLIC_BASE_URL` | URL base app (es. `http://localhost:3000`) |

## Flusso utente

```
/ → /rooms?checkIn=...&checkOut=...&guests=...
  → /booking?roomId=...&totalPrice=...&...
  → POST /api/octorate/reservations
  → /confirmation?code=...
```

## White-label

Personalizza `config/property.ts` oppure imposta le variabili `NEXT_PUBLIC_*` per ogni deployment.

## Stack

- Next.js 14 App Router, TypeScript strict
- Tailwind CSS
- react-day-picker, react-hook-form + zod
- OAuth 2.0 client_credentials (server-side only)

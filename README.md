# AmarBazar — Multi-Vendor Marketplace

AmarBazar is a multi-vendor marketplace project for customers and independent sellers in India.

**Project creator attribution:** Surajit  
**Copyright attribution:** Copyright © 2026 Surajit

## Approved marketplace rules

- Customer and seller registration collect a name and mobile number. OTP verification must be enabled through a production SMS/OTP provider before launch.
- Seller activation fee: ₹500 one-time. It is intended to be non-refundable after activation, subject to applicable law and payment-error/unauthorised-payment handling.
- Platform commission: 5% of eligible product selling value, excluding delivery charges.
- Customers pay only when placing an order. No customer subscription fee.
- Initial checkout is online-payment only. COD is deferred.
- Sellers arrange delivery themselves or through a courier.
- Customers can submit a complaint within 3 calendar days after delivery is recorded.
- No general change-of-mind return programme is planned for the initial release. Mandatory consumer rights and remedies under applicable law are not waived.
- Seller payouts must use an appropriately authorised payment provider's marketplace settlement facility and follow its settlement cycle and compliance requirements.
- Seller misconduct complaints are reviewed and may result in warnings, listing restrictions, suspension or termination after a fair process.

## Important implementation status

The rules above are product requirements, not a statement that all workflows are already implemented. OTP, seller fee collection, payment verification, 5% commission calculation, marketplace settlement, automated payouts, delivery confirmation and complaint workflows must be built and tested before accepting live transactions.

## Technology

- Next.js 14 App Router and TypeScript
- PostgreSQL and Prisma
- NextAuth.js
- Razorpay package is present; marketplace/route settlement access and approval must be confirmed with the provider
- Render deployment

## Development

```bash
npm install
npx prisma generate
npm run dev
```

Before deploying schema changes, validate Prisma and use a reviewed database migration. Do not run destructive schema operations against production without a verified backup.

## Environment secrets

Keep database credentials, authentication secrets, payment keys, SMS/OTP credentials and webhook secrets in the hosting provider's encrypted environment variables. Never commit real values to Git. Use separate test and production keys.

See:
- `docs/OWNERSHIP.md` for project attribution and security rules.
- `/policies` for the current marketplace policy draft.

## Legal notice

The policy page is a working draft, not legal advice or a guarantee of compliance. Have an Indian lawyer review the marketplace's legal entity details, grievance mechanism, consumer disclosures, privacy notice, seller agreement, tax treatment and payment-provider structure before public launch.

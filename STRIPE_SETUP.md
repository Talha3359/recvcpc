# Stripe Payment Integration Setup

## Overview
The investment page allows users to enter a specific amount and pay via Stripe Checkout.

## Setup Instructions

### 1. Get Stripe API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Create an account or log in
3. Navigate to **Developers** → **API keys**
4. Copy your **Publishable key** (starts with `pk_test_`)
5. Copy your **Secret key** (starts with `sk_test_`)

### 2. Update .env File

Add your Stripe keys to the `.env` file:

```env
STRIPE_SECRET_KEY=sk_test_your_actual_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_actual_stripe_publishable_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**Important:** Replace the placeholder values with your actual Stripe keys!

### 3. Test the Integration

1. Start the development server: `npm run dev`
2. Navigate to http://localhost:3000
3. Click "Invest Now" button
4. Enter an investment amount (minimum $10)
5. Click "Invest $XX Now"
6. You'll be redirected to Stripe Checkout
7. Use test card: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits

### 4. Investment Flow

1. **Home Page** → Click "Invest Now" button
2. **Investment Page** (`/invest`) → Enter amount and select portfolio
3. **Stripe Checkout** → Complete payment
4. **Success Page** (`/invest/success`) → Confirmation

## Features

✅ Custom investment amount input  
✅ Quick select buttons ($10, $50, $100, $500, $1000, $5000)  
✅ Portfolio selection via URL parameter  
✅ Secure Stripe Checkout integration  
✅ Success page with confirmation  
✅ Minimum investment validation ($10)  

## Files Created

- `/app/invest/page.tsx` - Investment page with amount input
- `/app/invest/success/page.tsx` - Success confirmation page
- `/app/api/create-checkout-session/route.ts` - Stripe API endpoint
- Updated `/components/Hero.tsx` - "Invest Now" CTA
- Updated `/components/InvestmentCard.tsx` - Portfolio-specific invest buttons

## Production Deployment

For production:

1. Replace test keys with live keys (start with `pk_live_` and `sk_live_`)
2. Update `NEXT_PUBLIC_BASE_URL` to your production domain
3. Enable webhook endpoints in Stripe Dashboard
4. Set up proper error handling and logging

## Security Notes

- Secret keys are stored server-side only
- Never expose `STRIPE_SECRET_KEY` to the client
- Publishable key is safe to use in client-side code
- All payment processing happens on Stripe's secure servers

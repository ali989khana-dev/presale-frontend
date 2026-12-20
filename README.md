# Metanews Project Setup Guide

This guide will help you set up and run the Metanews project locally. The project consists of three main components: smart contracts, backend API, and frontend application.

## Prerequisites

- Node.js and npm installed
- Git installed
- 4 terminal windows/tabs available

## Project Structure

```
meta_news/
├── smart-contract/    # Solidity smart contracts
├── backend/          # Node.js API server
└── frontend/         # Next.js frontend application
```

## Setup Instructions

### 1. Clone All Three Projects

Clone the repository and navigate to the project directory:

```bash
git clone <repository-url>
cd meta_news
```

### 2. Environment Configuration

Add `.env` files in all three project directories:

- `smart-contract/.env`
- `backend/.env`
- `frontend/.env`

### 3. Install Dependencies

Install packages in each project directory:

```bash
# Smart Contract
cd smart-contract
npm install

# Backend
cd ../backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Start Development Environment

Open 4 terminal windows/tabs and follow these steps:

#### Terminal 1: Smart Contract - Hardhat Node

```bash
cd smart-contract
npx hardhat node
```

#### Terminal 2: Smart Contract - Deploy Contracts

```bash
cd smart-contract
npm run deploy:local
```

**Important**: After deployment, contract addresses will be saved in `deployment.json`. Update these addresses in:

- Backend `.env` file
- Frontend `web3Config.ts` file
- Replace ABIs in both backend and frontend if they change

#### Terminal 3: Backend Server

```bash
cd backend
npm run dev
```

#### Terminal 4: Frontend Application

```bash
cd frontend
npm run dev
```

### 5. Initial Setup

1. **Access Swagger Documentation**: Open [https://server.metanews/api-docs/#/](https://server.metanews/api-docs/#/) and select "metanews" server

2. **Register Customer**: Use the Swagger docs to register a customer (one-time setup)

3. **Create Presale**: In Terminal 2, run:

   ```bash
   npm run create:presale
   ```

4. **Create Test Stages**: In Swagger docs, call the API: `/api/stages/create-test-stages`

### 6. Testing the Application

1. **Access Frontend**: Navigate to [http://metanews.com](http://metanews.com)

2. **Purchase Tokens**:

   - Use the 2nd account from Hardhat node for USDT purchases
   - Use the 3rd account from Hardhat node for USDC purchases

3. **Staking**: After purchasing tokens, click "Staking" from the navbar, select duration, and click "Stake"

## Development Notes

- The Hardhat node provides test accounts with pre-funded ETH
- Contract addresses may change after redeployment - always update configuration files
- ABI files should be synchronized between backend and frontend

## Important Reminder

⚠️ **DO NOT PUSH ANY CODE BEFORE THE TASK DEMO IN THE MEETING**

## Troubleshooting

If you encounter issues:

1. Ensure all `.env` files are properly configured
2. Check that all dependencies are installed
3. Verify contract addresses are updated after deployment
4. Ensure Hardhat node is running before deploying contracts
5. Check that all services are running on the correct ports

## Support

For additional help, refer to the project documentation or contact the development team.

### Contact form

The /contact page uses Cloudflare Turnstile and Resend. Configure these in the deployment environment and rebuild.

- NEXT_PUBLIC_TURNSTILE_SITE_KEY — public widget key for the site's domain
- TURNSTILE_SECRET_KEY — matching server-only verification secret
- RESEND_API_KEY — server-only email sending key
- CONTACT_FROM — optional sender on a verified Resend domain. The default onboarding@resend.dev can only send to the Resend account owner.

Keep secrets out of Git. The recipient is in src/app/contact/settings.ts. The visitor's email is used only as the reply address and in the message text. Without configuration the page opens a draft in the visitor’s email app for manual sending and offers a direct email link.

On Vercel, open the frontend project → Settings → Environment Variables. Add the three required keys above for Production, marking the two server keys Sensitive. Use a managed Turnstile widget with the live site's hostnames and a Resend sending-only key. Redeploy after saving. Test /contact in a private window, confirm receipt in the inbox and verify Reply addresses the visitor. An accepted API response alone does not confirm inbox delivery.

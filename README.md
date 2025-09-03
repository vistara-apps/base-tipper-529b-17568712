# Base Tipper

Base Tipper is a Base MiniApp allowing users to easily tip creators using USDC on the Base network, with optional tipping goals and recognition features.

## Features

- **USDC Tipping**: Send tips in USDC directly to a creator's Base wallet address within the Base MiniApp frame.
- **Tipping Goals & Progress**: Creators can set specific tipping goals and display their progress towards that goal.
- **Tipped Creators Showcase**: Displays a list of recently tipped creators or top tippers on a creator's profile.

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Authentication**: Privy for wallet connection and Farcaster authentication
- **Blockchain**: Base network, USDC token, ethers.js
- **Data Fetching**: Airstack for Farcaster profile data

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A Base wallet with some ETH for gas
- A Farcaster account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vistara-apps/base-tipper-529b-17568712.git
   cd base-tipper-529b-17568712
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create a `.env.local` file with the following variables:
   ```
   NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   NEXT_PUBLIC_AIRSTACK_API_KEY=your_airstack_api_key
   NEXT_PUBLIC_API_BASE_URL=/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Business Model

Base Tipper charges a 0.5% transaction fee on each tip, capped at $5. This fee is automatically deducted from the tip amount before it is sent to the creator.

## Documentation

- [Technical Specification](./TECHNICAL_SPECIFICATION.md)
- [Development Steps](./DEVELOPMENT_STEPS.md)

## License

This project is licensed under the MIT License - see the LICENSE file for details.


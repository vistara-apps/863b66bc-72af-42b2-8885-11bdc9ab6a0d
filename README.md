# Ship & Earn - Decentralized Delivery Bounties

A decentralized marketplace for local deliveries, connecting users who need items moved with couriers willing to fulfill bounties, built for Base's social and wallet-native experience.

## Features

- **Create Delivery Bounty**: Users can create bounties for local deliveries with USDC rewards
- **Browse & Accept Bounties**: Couriers can browse and accept available delivery bounties
- **Proof of Delivery**: Upload delivery proof via IPFS with photo verification
- **Reputation System**: On-chain reputation scoring for trust and accountability
- **Secure Payments**: USDC escrow payments released upon verified delivery

## Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Blockchain**: Base network with OnchainKit integration
- **Wallet**: MiniKit for seamless wallet integration
- **Storage**: Pinata for IPFS-based proof of delivery
- **Payments**: USDC on Base with smart contract escrow

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   
4. Add your API keys to `.env.local`:
   - OnchainKit API key
   - Pinata API credentials

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

### Data Models

- **User**: Profile with reputation score and delivery history
- **Bounty**: Delivery request with pickup/dropoff locations and reward
- **DeliveryProof**: IPFS-stored proof of delivery with photos
- **Rating**: Peer-to-peer rating system for trust building

### User Flows

1. **Create Bounty**: User specifies delivery details and locks USDC in escrow
2. **Accept Bounty**: Courier accepts and begins delivery
3. **Submit Proof**: Courier uploads delivery proof to IPFS
4. **Verify & Pay**: User verifies delivery, smart contract releases payment
5. **Rate Experience**: Both parties rate each other for reputation

## Smart Contract Integration

The app integrates with Base smart contracts for:
- USDC escrow and payment release
- Reputation score management
- Bounty state transitions
- Dispute resolution

## Mobile-First Design

Built with a mobile-first approach featuring:
- Responsive glass-morphism UI
- Touch-friendly navigation
- Progressive Web App capabilities
- Optimized for Base Mini App experience

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

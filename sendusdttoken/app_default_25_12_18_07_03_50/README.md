# TokenTransferManager Frontend

This is a React frontend application for interacting with the `TokenTransferManager` smart contract deployed on the Binance Smart Chain (BSC) Testnet. The app allows users to connect their wallet, transfer tokens from a specified user, and transfer contract ownership.

---

## Features

- Connect wallet via MetaMask, Trust Wallet, or WalletConnect
- Supports Binance Smart Chain Testnet (chainId 97)
- Input user address and token amount to call `transferFromUser`
- Transfer contract ownership by specifying a new owner address
- Displays transaction status and error messages
- Responsive and accessible UI

---

## Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)
- A wallet supporting Binance Smart Chain Testnet (e.g., MetaMask with BSC Testnet configured)

---

## Installation

1. Clone the repository or copy the files locally.

2. Install dependencies:

    npm install

3. Create a `.env` file in the root directory based on `.env.example`:

    REACT_APP_CONTRACT_ADDRESS=0xYourContractAddressHere
    REACT_APP_BSC_TESTNET_RPC=https://data-seed-prebsc-1-s1.binance.org:8545/

   - Replace `0xYourContractAddressHere` with the deployed contract address.
   - The RPC URL defaults to the public BSC testnet RPC but can be customized.

---

## Configuration

- **Contract Address**: Set `REACT_APP_CONTRACT_ADDRESS` in your `.env` file to your deployed contract's address.
- **BSC Testnet RPC**: Optionally override `REACT_APP_BSC_TESTNET_RPC` if you want to use a different RPC endpoint.

---

## Running the Application

Start the development server with:

    npm start

The app will be available at [http://localhost:3000](http://localhost:3000).

---

## Usage

1. Click "Connect Wallet" to connect your BSC Testnet wallet.
2. After connection, your wallet address and network chain ID will display.
3. Use the **Transfer Tokens From User** form to input:
    - User Address: The address from which tokens will be transferred.
    - Token Amount: Number of tokens to transfer (positive integer).
4. Click "Transfer From User" to submit the transaction.
5. Use the **Transfer Contract Ownership** form to specify a new owner address and submit ownership transfer.
6. Transaction statuses and errors will be shown below each form.

---

## Troubleshooting

- **Wallet not connecting or no accounts detected**: Make sure your wallet (e.g., MetaMask) is unlocked and set to Binance Smart Chain Testnet.
- **Wrong network error**: Switch your wallet network to Binance Smart Chain Testnet (Chain ID 97).
- **Transaction fails or reverts**: Verify the addresses and token amounts are correct and the connected wallet has sufficient permissions and funds.
- **Environment variables not loaded**: Restart the dev server after modifying `.env`.

---

## Project Structure


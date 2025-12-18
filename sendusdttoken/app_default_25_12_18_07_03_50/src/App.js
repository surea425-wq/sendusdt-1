import React, { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";
import WalletConnectProvider from "@walletconnect/web3-provider";

import TransferForm from "./components/TransferForm";
import OwnershipTransfer from "./components/OwnershipTransfer";
import contractAbi from "./contract/TokenTransferManagerABI.json";
import "./App.css";

const BSC_TESTNET_CHAIN_ID = 97;

const providerOptions = {
  walletconnect: {
    package: WalletConnectProvider,
    options: {
      rpc: {
        97: process.env.REACT_APP_BSC_TESTNET_RPC || "https://data-seed-prebsc-1-s1.binance.org:8545/",
      },
      chainId: BSC_TESTNET_CHAIN_ID,
    },
  },
};

function App() {
  const [web3Modal, setWeb3Modal] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState(null);
  const [contract, setContract] = useState(null);
  const [error, setError] = useState("");

  const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS;

  const resetApp = useCallback(() => {
    setProvider(null);
    setSigner(null);
    setAddress("");
    setChainId(null);
    setContract(null);
    setError("");
  }, []);

  const disconnect = useCallback(async () => {
    if (web3Modal) {
      await web3Modal.clearCachedProvider();
    }
    resetApp();
  }, [web3Modal, resetApp]);

  const connectWallet = useCallback(async () => {
    setError("");
    try {
      const web3ModalInstance = new Web3Modal({
        cacheProvider: true,
        providerOptions,
        disableInjectedProvider: false,
      });
      setWeb3Modal(web3ModalInstance);

      const instance = await web3ModalInstance.connect();

      const tempProvider = new ethers.providers.Web3Provider(instance);
      const tempSigner = tempProvider.getSigner();

      const tempAddress = await tempSigner.getAddress();
      const network = await tempProvider.getNetwork();

      if (network.chainId !== BSC_TESTNET_CHAIN_ID) {
        setError("Please connect to Binance Smart Chain Testnet (chainId 97).");
        return;
      }

      const tempContract = new ethers.Contract(contractAddress, contractAbi, tempSigner);

      setProvider(tempProvider);
      setSigner(tempSigner);
      setAddress(tempAddress);
      setChainId(network.chainId);
      setContract(tempContract);

      // Subscribe to accounts change
      instance.on("accountsChanged", (accounts) => {
        if (accounts.length === 0) {
          disconnect();
        } else {
          setAddress(accounts[0]);
        }
      });

      // Subscribe to chainId change
      instance.on("chainChanged", (chainIdHex) => {
        const cId = parseInt(chainIdHex, 16);
        if (cId !== BSC_TESTNET_CHAIN_ID) {
          setError("Please connect to Binance Smart Chain Testnet (chainId 97).");
          setChainId(cId);
        } else {
          setError("");
          setChainId(cId);
        }
      });

      // Subscribe to provider disconnection
      instance.on("disconnect", () => {
        disconnect();
      });
    } catch (err) {
      setError("Connection failed: " + (err.message || err));
    }
  }, [contractAddress, disconnect]);

  // Auto connect if cached provider
  useEffect(() => {
    if (!web3Modal) {
      const web3ModalInstance = new Web3Modal({
        cacheProvider: true,
        providerOptions,
        disableInjectedProvider: false,
      });
      setWeb3Modal(web3ModalInstance);
      if (web3ModalInstance.cachedProvider) {
        connectWallet();
      }
    }
  }, [web3Modal, connectWallet]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>TokenTransferManager Frontend</h1>
        {address ? (
          <>
            <p>
              Connected Wallet: <code>{address}</code>
            </p>
            <p>
              Network Chain ID: <code>{chainId}</code>
            </p>
            <button className="btn btn-secondary" onClick={disconnect}>
              Disconnect Wallet
            </button>
          </>
        ) : (
          <button className="btn btn-primary" onClick={connectWallet}>
            Connect Wallet
          </button>
        )}
        {error && <p className="error">Error: {error}</p>}
      </header>

      {contract && !error && (
        <main>
          <TransferForm contract={contract} signerAddress={address} />
          <OwnershipTransfer contract={contract} signerAddress={address} />
        </main>
      )}

      <footer>
        <p>
          Connected to BSC Testnet | Contract: <code>{contractAddress}</code>
        </p>
      </footer>
    </div>
  );
}

export default App;

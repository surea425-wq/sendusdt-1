import React, { useState } from "react";
import PropTypes from "prop-types";

function TransferForm({ contract, signerAddress }) {
  const [userAddress, setUserAddress] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");
  const [txStatus, setTxStatus] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateAddress = (address) => {
    try {
      return /^0x[a-fA-F0-9]{40}$/.test(address);
    } catch {
      return false;
    }
  };

  const validateAmount = (amount) => {
    if (!amount) return false;
    try {
      const val = BigInt(amount);
      return val > 0n;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setTxStatus("");

    if (!validateAddress(userAddress)) {
      setError("Invalid user address.");
      return;
    }
    if (!validateAmount(tokenAmount)) {
      setError("Token amount must be a positive integer.");
      return;
    }

    try {
      setIsSubmitting(true);
      const tx = await contract.transferFromUser(userAddress, tokenAmount);
      setTxStatus("Transaction submitted. Waiting for confirmation...");
      await tx.wait();
      setTxStatus("Transaction confirmed!");
      setUserAddress("");
      setTokenAmount("");
    } catch (err) {
      let message = "Transaction failed.";
      if (err?.data?.message) message = err.data.message;
      else if (err?.message) message = err.message;
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2>Transfer Tokens From User</h2>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="userAddress">User Address</label>
        <input
          type="text"
          id="userAddress"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value.trim())}
          placeholder="0x..."
          required
          spellCheck="false"
          autoComplete="off"
          disabled={isSubmitting}
        />

        <label htmlFor="tokenAmount">Token Amount</label>
        <input
          type="number"
          id="tokenAmount"
          value={tokenAmount}
          onChange={(e) => setTokenAmount(e.target.value.trim())}
          min="1"
          step="1"
          placeholder="Amount"
          required
          disabled={isSubmitting}
        />

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Transfer From User"}
        </button>
      </form>

      {txStatus && <p className="status">{txStatus}</p>}
      {error && <p className="error">{error}</p>}
    </section>
  );
}

TransferForm.propTypes = {
  contract: PropTypes.object.isRequired,
  signerAddress: PropTypes.string.isRequired,
};

export default TransferForm;

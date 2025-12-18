import React, { useState } from "react";
import PropTypes from "prop-types";

function OwnershipTransfer({ contract, signerAddress }) {
  const [newOwner, setNewOwner] = useState("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setTxStatus("");

    if (!validateAddress(newOwner)) {
      setError("Invalid new owner address.");
      return;
    }

    try {
      setIsSubmitting(true);
      const tx = await contract.transferOwnership(newOwner);
      setTxStatus("Transaction submitted. Waiting for confirmation...");
      await tx.wait();
      setTxStatus("Ownership transferred successfully!");
      setNewOwner("");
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
      <h2>Transfer Contract Ownership</h2>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="newOwner">New Owner Address</label>
        <input
          type="text"
          id="newOwner"
          value={newOwner}
          onChange={(e) => setNewOwner(e.target.value.trim())}
          placeholder="0x..."
          required
          spellCheck="false"
          autoComplete="off"
          disabled={isSubmitting}
        />
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Transfer Ownership"}
        </button>
      </form>
      {txStatus && <p className="status">{txStatus}</p>}
      {error && <p className="error">{error}</p>}
    </section>
  );
}

OwnershipTransfer.propTypes = {
  contract: PropTypes.object.isRequired,
  signerAddress: PropTypes.string.isRequired,
};

export default OwnershipTransfer;

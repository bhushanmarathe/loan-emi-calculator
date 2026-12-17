function EMIResults({ results }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="results-container">
      <div className="emi-highlight">
        <p>Monthly EMI</p>
        <h2>{formatCurrency(results.emi)}</h2>
      </div>

      <div className="result-item">
        <span>Principal Amount</span>
        <strong>{formatCurrency(results.principal)}</strong>
      </div>

      <div className="result-item">
        <span>Total Interest</span>
        <strong>{formatCurrency(results.totalInterest)}</strong>
      </div>

      <div className="result-item">
        <span>Total Payment</span>
        <strong>{formatCurrency(results.totalPayment)}</strong>
      </div>
    </div>
  );
}

export default EMIResults;

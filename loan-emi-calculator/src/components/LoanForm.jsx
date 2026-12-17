import { useState } from "react";

const initialValues = {
  amount: "500000",
  interestRate: "20",
  tenure: "5",
};

function LoanForm({ onCalculate, onReset }) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [amountFocused, setAmountFocused] = useState(false);

  const formatAmount = (value) => {
    if (!value || !Number.isFinite(Number(value))) return "";

    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 2,
    }).format(Number(value));
  };

  const validateField = (name, value) => {
    const number = Number(value);

    if (value.trim() === "" || !Number.isFinite(number)) {
      return "This field is required.";
    }

    if (name === "amount" && number <= 0) {
      return "Loan amount must be greater than zero.";
    }

    if (name === "interestRate" && number < 0) {
      return "Interest rate cannot be negative.";
    }

    if (name === "tenure" && number <= 0) {
      return "Tenure must be greater than zero.";
    }

    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const sanitizedValue =
      name === "amount"
        ? value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1")
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));

    const error = validateField(name, sanitizedValue);

    setErrors((prev) => {
      const updatedErrors = { ...prev };

      if (error) {
        updatedErrors[name] = error;
      } else {
        delete updatedErrors[name];
      }

      return updatedErrors;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onCalculate({
      amount: Number(formData.amount),
      interestRate: Number(formData.interestRate),
      tenure: Number(formData.tenure),
    });
  };

  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    setAmountFocused(false);
    onReset();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="amount">Loan Amount (₹)</label>

        <input
          id="amount"
          type="text"
          inputMode="decimal"
          name="amount"
          value={
            amountFocused ? formData.amount : formatAmount(formData.amount)
          }
          onFocus={() => setAmountFocused(true)}
          onBlur={() => setAmountFocused(false)}
          onChange={handleChange}
          placeholder="Enter loan amount"
          aria-invalid={Boolean(errors.amount)}
          aria-describedby={errors.amount ? "amount-error" : undefined}
        />

        {errors.amount && (
          <p className="error" id="amount-error">
            {errors.amount}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="interestRate">Annual Interest Rate (%)</label>

        <input
          id="interestRate"
          type="number"
          name="interestRate"
          min="0"
          step="any"
          value={formData.interestRate}
          onChange={handleChange}
          placeholder="Enter interest rate"
          aria-invalid={Boolean(errors.interestRate)}
        />

        {errors.interestRate && <p className="error">{errors.interestRate}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="tenure">Loan Tenure (Years)</label>

        <input
          id="tenure"
          type="number"
          name="tenure"
          min="0"
          step="any"
          value={formData.tenure}
          onChange={handleChange}
          placeholder="Enter tenure in years"
          aria-invalid={Boolean(errors.tenure)}
        />

        {errors.tenure && <p className="error">{errors.tenure}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="calculate-btn">
          Calculate EMI
        </button>

        <button type="button" className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
}

export default LoanForm;

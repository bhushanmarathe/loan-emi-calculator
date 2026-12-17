export const calculateEMI = (principal, annualRate, tenureYears) => {
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  if (monthlyRate === 0) {
    const emi = principal / totalMonths;

    return {
      emi,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  const rateFactor = Math.pow(1 + monthlyRate, totalMonths);

  const emi = (principal * monthlyRate * rateFactor) / (rateFactor - 1);

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalInterest,
    totalPayment,
  };
};

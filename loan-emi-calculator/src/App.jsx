import { useState } from "react";
import LoanForm from "./components/LoanForm";
import EMIResults from "./components/EMIResults";
import { calculateEMI } from "./utils/emiCalculator";
import "./App.css";

function App() {
  const [results, setResults] = useState(null);

  const handleCalculate = ({ amount, interestRate, tenure }) => {
    const calculation = calculateEMI(amount, interestRate, tenure);

    setResults({
      ...calculation,
      principal: amount,
    });
  };

  return (
    <main className="app-container">
      <div className="calculator-card">
        <header className="app-header">
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan payments easily.</p>
        </header>

        <LoanForm
          onCalculate={handleCalculate}
          onReset={() => setResults(null)}
        />

        {results && <EMIResults results={results} />}
      </div>
    </main>
  );
}

export default App;

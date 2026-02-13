import { useState } from "react";
import "./LoanCalculator.css";

function LoanCalculator() {

  const loanTypes = {
    "Crop Loan": 7,
    "Tractor Loan": 9,
    "Personal Loan": 12
  };

  const [loanAmount, setLoanAmount] = useState("");
  const [years, setYears] = useState("");
  const [rate, setRate] = useState(7);
  const [loanType, setLoanType] = useState("Crop Loan");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  const calculateLoan = () => {

    if (!loanAmount || !years) {
      alert("Please enter all fields");
      return;
    }

    const principal = Number(loanAmount);
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPay = emiValue * months;
    const interest = totalPay - principal;

    setEmi(emiValue.toFixed(0));
    setTotalInterest(interest.toFixed(0));
    setTotalPayment(totalPay.toFixed(0));
  };

  const handleLoanType = (type) => {
    setLoanType(type);
    setRate(loanTypes[type]);
  };

  return (
    <div className="loan-card">

      <h2>💰 Farmer Loan Calculator</h2>

      {/* Loan Type */}
      <label>Loan Type</label>
      <select
        value={loanType}
        onChange={(e) => handleLoanType(e.target.value)}
      >
        {Object.keys(loanTypes).map((type) => (
          <option key={type}>{type}</option>
        ))}
      </select>

      {/* Loan Amount */}
      <label>Loan Amount (₹)</label>
      <input
        type="number"
        placeholder="Enter loan amount"
        value={loanAmount}
        onChange={(e) => setLoanAmount(e.target.value)}
      />

      {/* Years */}
      <label>Loan Duration (Years)</label>
      <input
        type="number"
        placeholder="Enter years"
        value={years}
        onChange={(e) => setYears(e.target.value)}
      />

      {/* Interest */}
      <label>Interest Rate (%)</label>
      <input
        type="number"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />

      <button onClick={calculateLoan}>
        Calculate EMI
      </button>

      {emi && (
        <div className="loan-result">

          <div className="result-box">
            <p>Monthly EMI</p>
            <h3>₹ {emi}</h3>
          </div>

          <div className="result-box">
            <p>Total Interest</p>
            <h3>₹ {totalInterest}</h3>
          </div>

          <div className="result-box">
            <p>Total Payment</p>
            <h3>₹ {totalPayment}</h3>
          </div>

        </div>
      )}
    </div>
  );
}

export default LoanCalculator;

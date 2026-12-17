# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React.js and Vite. It helps users calculate their monthly loan installments, total interest payable, and total payment based on loan details.

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total loan repayment.
- Support for zero-interest loans.
- Input validation for loan amount, interest rate, and tenure.
- Indian Rupee currency formatting.
- Responsive user interface.

## Tech Stack

- React.js
- JavaScript
- CSS
- Vite

## EMI Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:

- P = Principal loan amount
- R = Monthly interest rate (Annual rate / 12 / 100)
- N = Total number of monthly installments

For zero-interest loans:

EMI = Principal Amount / Total Number of Months

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   git clone https://github.com/bhushanmarathe/loan-emi-calculator

2. Navigate to the project directory:

   cd loan-emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in your terminal.

## Validation

- Loan amount must be greater than zero.
- Interest rate must be non-negative.
- Loan tenure must be greater than zero.
- Empty and invalid numeric inputs are rejected.

## Author

Developed as part of a technical assessment for Credit Samadhaan.

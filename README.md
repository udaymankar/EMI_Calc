# EMI Calculator

A lightweight, responsive loan EMI calculator built with **HTML, CSS and vanilla JavaScript**. Enter a loan amount, annual interest rate and tenure to calculate the estimated monthly EMI, total interest and total repayment.

## Live demo

Enable **GitHub Pages** for this repository (Settings → Pages → Deploy from a branch → `main` → `/ (root)`). Once deployed, the page will be available at:

`https://udaymankar.github.io/EMI_Calc/`

## Features

- Calculates monthly EMI from principal, annual interest rate and loan tenure.
- Displays total interest and total repayment.
- Shows principal versus interest as a simple visual breakdown.
- Supports both direct number entry and range sliders.
- Validates empty, non-numeric and out-of-range values.
- Handles a 0% interest rate without division-by-zero errors.
- Includes reset controls, accessible labels and responsive layouts.
- Uses no external libraries, frameworks, API keys or build tools.

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/udaymankar/EMI_Calc.git
   ```
2. Open the project folder.
3. Open `index.html` in a modern browser.

   For a local HTTP server, you can also run:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## EMI formula

For a loan with a fixed monthly interest rate, EMI is calculated using:

```
              P × r × (1 + r)^n
EMI = --------------------------------
              (1 + r)^n − 1
```

Where:

- **P** = principal loan amount
- **r** = monthly interest rate = annual interest rate / 12 / 100
- **n** = total number of monthly instalments = tenure in years × 12

When the interest rate is 0%, the formula simplifies to:

```
EMI = P / n
```

The calculator uses the standard reducing-balance formula. Displayed currency figures are rounded to whole rupees for readability; calculations retain full JavaScript number precision until display.

## Project structure

```
EMI_Calc/
├── index.html    # Calculator page and content
├── styles.css    # Responsive styling
├── script.js     # Validation and EMI calculation logic
└── README.md     # Project documentation
```

## Notes

This calculator provides an estimate for learning and planning. Actual repayment schedules may differ due to lender-specific rounding, fees, rate changes, payment dates and loan terms. It is not a loan offer or financial advice.

## Author

**Uday Kisan Mankar**

- GitHub: [@udaymankar](https://github.com/udaymankar)

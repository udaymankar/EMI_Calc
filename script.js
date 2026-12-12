(() => {
  "use strict";

  const defaults = { amount: 1000000, rate: 8.5, tenure: 10 };
  const fields = {
    amount: { input: document.getElementById("amount"), range: document.getElementById("amount-range"), error: document.getElementById("amount-error"), min: 1, max: 1000000000, label: "Loan amount" },
    rate: { input: document.getElementById("rate"), range: document.getElementById("rate-range"), error: document.getElementById("rate-error"), min: 0, max: 100, label: "Interest rate" },
    tenure: { input: document.getElementById("tenure"), range: document.getElementById("tenure-range"), error: document.getElementById("tenure-error"), min: 1, max: 30, label: "Loan tenure" }
  };

  const formatCurrency = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(Number.isFinite(value) ? value : 0);

  function readValues() {
    return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, Number(field.input.value)]));
  }

  function validate(values) {
    let valid = true;
    for (const [key, field] of Object.entries(fields)) {
      const value = values[key];
      let message = "";
      if (field.input.value.trim() === "" || !Number.isFinite(value)) {
        message = "Please enter a valid number.";
      } else if (value < field.min || value > field.max) {
        message = `Enter a value between ${field.min.toLocaleString("en-IN")} and ${field.max.toLocaleString("en-IN")}.`;
      }
      field.error.textContent = message;
      field.input.setAttribute("aria-invalid", message ? "true" : "false");
      if (message) valid = false;
    }
    return valid;
  }

  function calculateEMI(principal, annualRate, years) {
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;
    if (monthlyRate === 0) return principal / months;
    const factor = Math.pow(1 + monthlyRate, months);
    return principal * monthlyRate * factor / (factor - 1);
  }

  function render(values) {
    const emi = calculateEMI(values.amount, values.rate, values.tenure);
    const months = values.tenure * 12;
    const total = emi * months;
    const interest = Math.max(0, total - values.amount);
    const principalPercent = total > 0 ? (values.amount / total) * 100 : 0;
    const interestPercent = total > 0 ? (interest / total) * 100 : 0;

    document.getElementById("emi-value").textContent = formatCurrency(emi);
    document.getElementById("principal-value").textContent = formatCurrency(values.amount);
    document.getElementById("interest-value").textContent = formatCurrency(interest);
    document.getElementById("total-value").textContent = formatCurrency(total);
    document.getElementById("principal-bar").style.width = `${principalPercent}%`;
    document.getElementById("interest-bar").style.width = `${interestPercent}%`;
    document.getElementById("principal-percent").textContent = `${principalPercent.toFixed(1)}%`;
    document.getElementById("interest-percent").textContent = `${interestPercent.toFixed(1)}%`;
  }

  function updateFromInputs(changedKey) {
    const values = readValues();
    if (!validate(values)) return;
    for (const [key, field] of Object.entries(fields)) {
      if (key === changedKey) field.range.value = Math.min(Number(field.range.max), Math.max(Number(field.range.min), values[key]));
      else field.range.value = Math.min(Number(field.range.max), Math.max(Number(field.range.min), values[key]));
    }
    render(values);
  }

  for (const [key, field] of Object.entries(fields)) {
    field.input.addEventListener("input", () => updateFromInputs(key));
    field.range.addEventListener("input", () => {
      field.input.value = field.range.value;
      updateFromInputs(key);
    });
  }

  document.getElementById("reset-button").addEventListener("click", () => {
    for (const [key, field] of Object.entries(fields)) {
      field.input.value = defaults[key];
      field.range.value = Math.min(Number(field.range.max), Math.max(Number(field.range.min), defaults[key]));
      field.error.textContent = "";
      field.input.setAttribute("aria-invalid", "false");
    }
    render(defaults);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  render(defaults);
})();

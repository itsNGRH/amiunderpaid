const form = document.getElementById("calculator");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
  result.style = "display:block"
  e.preventDefault();

  const monthlyIncome = Number(document.getElementById("income").value);
  const hoursPerWeek = Number(document.getElementById("hours").value);
  const monthlyExpenses = Number(document.getElementById("expenses").value);
  const taxPercent = Number(document.getElementById("tax").value);

  const yearlyIncome = monthlyIncome * 12;
  const yearlyExpenses = monthlyExpenses * 12;
  const taxes = yearlyIncome * (taxPercent / 100);
  const netIncome = yearlyIncome - taxes - yearlyExpenses;
  const yearlyHours = hoursPerWeek * 52;
  const hourlyRate = netIncome / yearlyHours;

  let message = "";

  if (hourlyRate < 15) {
    message = "You are significantly underpaid.";
  } else if (hourlyRate < 25) {
    message = "You might be underpaid.";
  } else {
    message = "You are earning a reasonable hourly rate.";
  }

  result.innerHTML = `
    <h2>$${hourlyRate.toFixed(2)} / hour</h2>
    <p>${message}</p>
    <p><strong>Most people underestimate how much work costs them.</strong></p>
    <a href="https://buy.stripe.com/test_5kQ6oG9jhdwXbSn1qkgYU00" target="_blank">
        <button>Unlock Full Breakdown – $7</button>
    </a>
  `;
});

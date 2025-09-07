document.getElementById("taxForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const income = parseFloat(document.getElementById("income").value);
  const deductions = parseFloat(document.getElementById("deductions").value);

  // Call backend API
  const response = await fetch("http://localhost:3000/api/reports", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_TOKEN_HERE"
    },
    body: JSON.stringify({ name, email, income, deductions })
  });

  const data = await response.json();
  console.log(data);

  if (data.tax) {
    document.getElementById("result").innerText = 
      `Calculated Tax for ${name}: ₹${data.tax}`;
  } else {
    document.getElementById("result").innerText = 
      "Something went wrong. Check console.";
  }
});

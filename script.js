const products = [
  {
    name: "CampusBook Pro 14",
    price: 42999,
    tags: ["college", "programming"],
    reason: "Good balance of performance, portability and price."
  },
  {
    name: "CodeMate 15",
    price: 48999,
    tags: ["programming", "performance"],
    reason: "Good choice for coding and multitasking."
  },
  {
    name: "StudyLite 14",
    price: 34999,
    tags: ["college", "budget"],
    reason: "Budget-friendly option for everyday college work."
  }
];

function recommend() {
  const input = document.getElementById("request").value.toLowerCase();
  const results = document.getElementById("results");

  if (!input.trim()) {
    results.classList.remove("hidden");
    results.innerHTML = "<div class='summary'>Please enter your requirement.</div>";
    return;
  }

  let budget = Infinity;
  const match = input.match(/(?:under|below|within)\s*(?:₹|rs\.?)?\s*([\d,]+)\s*(k)?/i);

  if (match) {
    budget = Number(match[1].replace(/,/g, ""));
    if (match[2]) budget *= 1000;
  }

  const programming =
    input.includes("program") ||
    input.includes("coding") ||
    input.includes("developer");

  const college =
    input.includes("college") ||
    input.includes("student") ||
    input.includes("study");

  let list = products.filter(product => product.price <= budget);

  list = list
    .map(product => {
      let score = 0;

      if (programming && product.tags.includes("programming")) score += 20;
      if (college && product.tags.includes("college")) score += 15;
      score += 10;

      return { ...product, score };
    })
    .sort((a, b) => b.score - a.score);

  results.classList.remove("hidden");

  if (list.length === 0) {
    results.innerHTML =
      "<div class='summary'><strong>No matching products found.</strong><br>Try increasing your budget.</div>";
    return;
  }

  results.innerHTML = `
    <div class="summary">
      <strong>AI understood your requirement:</strong><br>
      ${college ? "College • " : ""}
      ${programming ? "Programming • " : ""}
      ${budget !== Infinity ? "Budget ₹" + budget.toLocaleString("en-IN") : "No budget specified"}
    </div>
  `;

  list.slice(0, 3).forEach(product => {
    results.innerHTML += `
      <article class="product">
        <h3>${product.name}</h3>
        <div class="price">₹${product.price.toLocaleString("en-IN")}</div>
        <p class="reason">${product.reason}</p>
        ${product.tags.map(tag => `<span class="badge">${tag}</span>`).join("")}
      </article>
    `;
  });
}

document
  .getElementById("recommendBtn")
  .addEventListener("click", recommend);

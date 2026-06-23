const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const params = new URLSearchParams(location.search);
const symbols = params.get("symbols");

const compareResults = document.getElementById("compareResults");

async function loadComparePage() {
  if (!symbols) {
    compareResults.innerHTML = "<p>No companies selected.</p>";
    return;
  }

  try {
    const symbolArray = symbols.split(",");

    const profilePromises = symbolArray.map((symbol) => {
      const url = `https://financialmodelingprep.com/stable/profile?symbol=${symbol}&apikey=${API_KEY}`;
      return fetch(url).then((response) => response.json());
    });

    const results = await Promise.all(profilePromises);
    const companies = results.map((result) => result[0]).filter(Boolean);

    renderCompanies(companies);
  } catch (error) {
    console.error(error);
    compareResults.innerHTML = "<p>Something went wrong.</p>";
  }
}

function renderCompanies(companies) {
  compareResults.innerHTML = "";

  companies.forEach((company) => {
    const changeClass = company.changePercentage >= 0 ? "positive" : "negative";

    const card = document.createElement("div");
    card.className = "compare-card";

    card.innerHTML = `
      <img src="${company.image}" alt="${company.companyName} logo" class="company-logo" />
      <h2>${company.companyName}</h2>
      <p><strong>Symbol:</strong> ${company.symbol}</p>
      <p><strong>Price:</strong> $${company.price}</p>
      <p><strong>Change:</strong> 
        <span class="${changeClass}">${company.changePercentage}%</span>
      </p>
      <p><strong>Sector:</strong> ${company.sector}</p>
      <p><strong>Industry:</strong> ${company.industry}</p>
      <p><strong>CEO:</strong> ${company.ceo}</p>
      <a href="${company.website}" target="_blank">Website</a>
    `;

    compareResults.appendChild(card);
  });
}

loadComparePage();
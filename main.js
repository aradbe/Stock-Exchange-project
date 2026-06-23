const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const loading = document.getElementById("loading");

async function searchCompanies() {
  const query = searchInput.value.trim();

  if (!query) {
    return;
  }

  results.innerHTML = "";
  loading.classList.remove("hidden");

  try {
    const url = `https://financialmodelingprep.com/stable/search-symbol?query=${query}&limit=10&exchange=NASDAQ&apikey=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || !Array.isArray(data)) {
      throw new Error(
        data["Error Message"] ||
        data.message ||
        `HTTP ${response.status}`
      );
    }

    renderResults(data);
  } catch (error) {
    console.error(error);
    results.innerHTML = `<li>Something went wrong: ${error.message}</li>`;
  } finally {
    loading.classList.add("hidden");
  }
} // <-- THIS WAS MISSING

function renderResults(companies) {
  results.innerHTML = "";

  companies.forEach((company) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <a href="company.html?symbol=${company.symbol}">
        ${company.name} (${company.symbol})
      </a>
    `;

    results.appendChild(li);
  });
}

searchBtn.addEventListener("click", searchCompanies);
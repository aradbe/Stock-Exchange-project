const API_KEY = "PUT_YOUR_API_KEY_HERE";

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
    const url = `https://financialmodelingprep.com/api/v3/search?query=${query}&limit=10&exchange=NASDAQ&apikey=${API_KEY}`;

    const response = await fetch(url);
    const companies = await response.json();

    renderResults(companies);
  } catch (error) {
    console.error(error);
    results.innerHTML = "<li>Something went wrong</li>";
  } finally {
    loading.classList.add("hidden");
  }
}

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
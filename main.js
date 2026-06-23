const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const loading = document.getElementById("loading");

async function searchCompanies() {
  const query = searchInput.value.trim();

  if (!query) return;

  results.innerHTML = "";
  loading.classList.remove("hidden");

  try {
    const searchUrl = `https://financialmodelingprep.com/stable/search-symbol?query=${query}&limit=10&exchange=NASDAQ&apikey=${API_KEY}`;

    const searchResponse = await fetch(searchUrl);
    const companies = await searchResponse.json();

    if (!searchResponse.ok || !Array.isArray(companies)) {
      throw new Error("Search failed");
    }

    const symbols = companies.map((company) => company.symbol).join(",");

    const profileUrl = `https://financialmodelingprep.com/stable/profile?symbol=${symbols}&apikey=${API_KEY}`;

    const profileResponse = await fetch(profileUrl);
    const profiles = await profileResponse.json();

    if (!profileResponse.ok || !Array.isArray(profiles)) {
      throw new Error("Profile data failed");
    }

    renderResults(profiles);
  } catch (error) {
    console.error(error);
    results.innerHTML = `<li>Something went wrong: ${error.message}</li>`;
  } finally {
    loading.classList.add("hidden");
  }
}

function renderResults(companies) {
  results.innerHTML = "";

  companies.forEach((company) => {
    console.log(company); // <- ADD THIS

    const li = document.createElement("li");

    const image = company.image || "https://via.placeholder.com/50";
    const change = company.changePercentage || company.changesPercentage || 0;
    const changeClass = change >= 0 ? "positive" : "negative";

    li.innerHTML = `
  <a href="company.html?symbol=${company.symbol}" class="result-item">
    <img src="${image}" alt="${company.companyName} logo" class="result-logo" />
    <span>${company.companyName} (${company.symbol})</span>
    <span class="${changeClass}">${change}%</span>
  </a>
`;

    results.appendChild(li);
  });
}

searchBtn.addEventListener("click", searchCompanies);

const marquee = new Marquee(
  document.getElementById("marquee"),
  API_KEY
);

marquee.load();

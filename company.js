const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const loading = document.getElementById("loading");
const companyInfo = document.getElementById("companyInfo");
const stockChart = document.getElementById("stockChart");

const params = new URLSearchParams(window.location.search);
const symbol = params.get("symbol");

async function loadCompanyPage() {
  if (!symbol) {
    companyInfo.innerHTML = "<p>No company symbol found.</p>";
    loading.style.display = "none";
    return;
  }

  try {
    const profileUrl = `https://financialmodelingprep.com/stable/profile?symbol=${company.symbol}&apikey=${API_KEY}`;
    const historyUrl = `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=${symbol}&apikey=${API_KEY}`;
    const profileResponse = await fetch(profileUrl);
    const profileData = await profileResponse.json();

    const historyResponse = await fetch(historyUrl);
    const historyData = await historyResponse.json();

    if (!Array.isArray(profileData) || profileData.length === 0) {
      throw new Error("No company profile found");
    }

    if (!Array.isArray(historyData)) {
      throw new Error("No history found");
    }

    renderCompany(profileData[0]);
    renderChart(historyData);
  } catch (error) {
    console.error(error);
    companyInfo.innerHTML = "<p>Something went wrong loading the company.</p>";
  } finally {
    loading.style.display = "none";
  }
}

function renderCompany(profile) {
  const change = profile.changesPercentage || profile.changePercentage || 0;
  const changeClass = change >= 0 ? "positive" : "negative";

  companyInfo.innerHTML = `
    <section class="company-header">
      <img src="${profile.image}" alt="${profile.companyName} logo" class="company-logo" />
      <h1>${profile.companyName} (${profile.industry})</h1>
    </section>

    <h2>
      Stock price: $${profile.price}
      <span class="${changeClass}">(${change}%)</span>
    </h2>

    <p class="description">${profile.description}</p>

    <a href="${profile.website}" target="_blank">Company Website</a>
  `;
}

function renderChart(history) {
  const lastItems = history.slice(0, 50).reverse();

  const labels = lastItems.map((item) => item.date);
  const prices = lastItems.map((item) => item.close);

  new Chart(stockChart, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Stock Price History",
          data: prices,
          backgroundColor: "rgba(255, 99, 132, 0.5)",
          borderColor: "rgba(255, 99, 132, 1)",
          fill: true,
        },
      ],
    },
  });
}

loadCompanyPage();

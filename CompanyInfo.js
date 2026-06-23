class CompanyInfo {
  constructor(element, symbol, apiKey) {
    this.element = element;
    this.symbol = symbol;
    this.apiKey = apiKey;
    this.profile = null;
  }

  async load() {
    this.element.innerHTML = "<p>Loading company...</p>";

    try {
      const url = `https://financialmodelingprep.com/stable/profile?symbol=${this.symbol}&apikey=${this.apiKey}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || !Array.isArray(data) || data.length === 0) {
        throw new Error("Company profile not found");
      }

      this.profile = data[0];
      this.render();
    } catch (error) {
      console.error(error);
      this.element.innerHTML = `<p>Something went wrong: ${error.message}</p>`;
    }
  }

  render() {
    const change = this.profile.changePercentage || 0;
    const changeClass = change >= 0 ? "positive" : "negative";

    this.element.innerHTML = `
      <section class="company-header">
        <img src="${this.profile.image}" alt="${this.profile.companyName} logo" class="company-logo" />
        <h1>${this.profile.companyName}</h1>
      </section>

      <h2>
        Stock price: $${this.profile.price}
        <span class="${changeClass}">(${change}%)</span>
      </h2>

      <p class="description">${this.profile.description}</p>

      <a href="${this.profile.website}" target="_blank">Company Website</a>

      <canvas id="stockChart"></canvas>
    `;
  }

  async addChart() {
    const url = `https://financialmodelingprep.com/stable/historical-price-eod/light?symbol=${this.symbol}&apikey=${this.apiKey}`;

    const response = await fetch(url);
    const history = await response.json();

    if (!response.ok || !Array.isArray(history)) {
      throw new Error("Stock history not found");
    }

    const lastItems = history.slice(0, 50).reverse();

    const labels = lastItems.map((item) => item.date);
    const prices = lastItems.map((item) => item.close);

    const stockChart = document.getElementById("stockChart");

    new Chart(stockChart, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Stock Price History",
            data: prices,
            fill: true,
          },
        ],
      },
    });
  }
}
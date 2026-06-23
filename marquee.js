class Marquee {
  constructor(element, apiKey) {
    this.element = element;
    this.apiKey = apiKey;
  }

  async load() {
    const symbols = [
      "AAPL",
      "MSFT",
      "GOOGL",
      "AMZN",
      "NVDA",
      "META",
      "TSLA",
      "NFLX",
    ];

    try {
      const profilePromises = symbols.map((symbol) => {
        const url = `https://financialmodelingprep.com/stable/profile?symbol=${symbol}&apikey=${this.apiKey}`;

        return fetch(url).then((response) => response.json());
      });

      const results = await Promise.all(profilePromises);

      const stocks = results.map((result) => result[0]).filter(Boolean);

      this.render(stocks);
    } catch (error) {
      console.error(error);
    }
  }

  render(stocks) {
    this.element.innerHTML = `
      <div class="marquee-track">
        ${stocks
          .map((stock) => {
            const changeClass =
              stock.changePercentage >= 0
                ? "positive"
                : "negative";

            return `
              <span class="marquee-item ${changeClass}">
                ${stock.symbol} $${stock.price}
                (${stock.changePercentage}%)
              </span>
            `;
          })
          .join("")}
      </div>
    `;
  }
}
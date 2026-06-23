class SearchResult {
  constructor(element) {
    this.element = element;
  }

  renderResults(companies) {
    this.element.innerHTML = "";

    companies.forEach((company) => {
      const li = document.createElement("li");

      const image = company.image || "https://via.placeholder.com/50";
      const change = company.changePercentage || 0;
      const changeClass = change >= 0 ? "positive" : "negative";

      li.innerHTML = `
        <a href="company.html?symbol=${company.symbol}" class="result-item">
          <img src="${image}" alt="${company.companyName} logo" class="result-logo" />
          <span>${company.companyName} (${company.symbol})</span>
          <span class="${changeClass}">${change}%</span>
        </a>
      `;

      this.element.appendChild(li);
    });
  }
}
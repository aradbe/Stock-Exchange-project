class SearchResult {
  constructor(element) {
    this.element = element;
  }

  highlight(text, query) {
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, `<span class="highlight">$1</span>`);
  }

  renderResults(companies, query) {
    this.element.innerHTML = "";

    companies.forEach((company) => {
      const li = document.createElement("li");

      const image = company.image || "https://via.placeholder.com/50";
      const change = company.changePercentage || 0;
      const changeClass = change >= 0 ? "positive" : "negative";

      const highlightedName = this.highlight(company.companyName, query);
      const highlightedSymbol = this.highlight(company.symbol, query);

      li.innerHTML = `
        <a href="company.html?symbol=${company.symbol}" class="result-item">
          <img src="${image}" alt="${company.companyName} logo" class="result-logo" />
          <span>${highlightedName} (${highlightedSymbol})</span>
          <span class="${changeClass}">${change}%</span>
        </a>
      `;

      this.element.appendChild(li);
    });
  }
}
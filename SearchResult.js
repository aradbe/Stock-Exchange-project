class SearchResult {
  constructor(element) {
    this.element = element;
    this.compareCallback = null;
  }

  onCompare(callback) {
    this.compareCallback = callback;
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
        <div class="result-item">
          <a href="company.html?symbol=${company.symbol}" class="result-link">
            <img src="${image}" alt="${company.companyName} logo" class="result-logo" />
            <span>${highlightedName} (${highlightedSymbol})</span>
            <span class="${changeClass}">${change}%</span>
          </a>

          <button class="compare-btn">Compare</button>
        </div>
      `;

      const compareBtn = li.querySelector(".compare-btn");

      compareBtn.addEventListener("click", () => {
        if (this.compareCallback) {
          this.compareCallback(company);
        }
      });

      this.element.appendChild(li);
    });
  }
}
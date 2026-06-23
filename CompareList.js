class CompareList {
  constructor(element) {
    this.element = element;
    this.companies = [];
    this.render();
  }

  addCompany(company) {
    const alreadyExists = this.companies.some(
      (item) => item.symbol === company.symbol
    );

    if (alreadyExists) return;

    if (this.companies.length >= 3) {
      alert("You can compare up to 3 companies only");
      return;
    }

    this.companies.push(company);
    this.render();
  }

  removeCompany(symbol) {
    this.companies = this.companies.filter(
      (company) => company.symbol !== symbol
    );

    this.render();
  }

  render() {
    this.element.innerHTML = `
      <div class="compare-list">
        <div>
          ${this.companies
            .map(
              (company) => `
                <button class="compare-chip" data-symbol="${company.symbol}">
                  ${company.symbol} x
                </button>
              `
            )
            .join("")}
        </div>

        <button id="comparePageBtn" ${
          this.companies.length === 0 ? "disabled" : ""
        }>
          Compare
        </button>
      </div>
    `;

    this.element.querySelectorAll(".compare-chip").forEach((button) => {
      button.addEventListener("click", () => {
        this.removeCompany(button.dataset.symbol);
      });
    });

    const compareBtn = document.getElementById("comparePageBtn");

    compareBtn.addEventListener("click", () => {
      const symbols = this.companies
        .map((company) => company.symbol)
        .join(",");

      location.href = `compare.html?symbols=${symbols}`;
    });
  }
}
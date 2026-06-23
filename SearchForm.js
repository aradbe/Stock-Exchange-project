class SearchForm {
  constructor(element, apiKey) {
    this.element = element;
    this.apiKey = apiKey;
    this.render();
  }

  render() {
    this.element.innerHTML = `
      <div class="search-box">
        <input id="searchInput" type="text" placeholder="Search for company stock symbol" />
        <button id="searchBtn">Search</button>
      </div>
      <p id="loading" class="hidden">Loading...</p>
    `;

    this.input = document.getElementById("searchInput");
    this.button = document.getElementById("searchBtn");
    this.loading = document.getElementById("loading");
  }

  onSearch(callback) {
    this.button.addEventListener("click", async () => {
      const query = this.input.value.trim();
      if (!query) return;

      this.loading.classList.remove("hidden");

      try {
        const searchUrl = `https://financialmodelingprep.com/stable/search-symbol?query=${query}&limit=3&exchange=NASDAQ&apikey=${this.apiKey}`;

        const searchResponse = await fetch(searchUrl);
        const companies = await searchResponse.json();

        if (!searchResponse.ok || !Array.isArray(companies)) {
          throw new Error(
            "Search API limit reached. Wait a bit and try again.",
          );
        }

        const symbols = companies.map((company) => company.symbol);

        const profilePromises = symbols.map((symbol) => {
          const url = `https://financialmodelingprep.com/stable/profile?symbol=${symbol}&apikey=${this.apiKey}`;
          return fetch(url).then((response) => response.json());
        });

        const results = await Promise.all(profilePromises);
        const profiles = results.map((result) => result[0]).filter(Boolean);

        callback(profiles, query);
      } catch (error) {
        console.error(error);
      } finally {
        this.loading.classList.add("hidden");
      }
    });
  }
}

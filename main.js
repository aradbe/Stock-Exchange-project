const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const marquee = new Marquee(document.getElementById("marquee"), API_KEY);
marquee.load();

const form = new SearchForm(document.getElementById("form"), API_KEY);
const results = new SearchResult(document.getElementById("results"));
const compareList = new CompareList(document.getElementById("compareList"));

form.onSearch((companies, query) => {
  results.renderResults(companies, query);
});

results.onCompare((company) => {
  compareList.addCompany(company);
});
const API_KEY = "j4HKIgZJRPwReaqgSCDzSw9vEz1G4kJd";

const params = new URLSearchParams(location.search);
const symbol = params.get("symbol");

const compInfo = new CompanyInfo(
  document.getElementById("compInfo"),
  symbol,
  API_KEY
);

async function init() {
  await compInfo.load();
  await compInfo.addChart();
}

init();
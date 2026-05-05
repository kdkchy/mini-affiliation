const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");

const FILES = {
  users: "users.json",
  tenants: "tenants.json",
  products: "products.json",
  affiliations: "affiliations.json",
  recommendations: "recommendations.json",
  monetizations: "monetizations.json",
  orders: "orders.json"
};

function dataPath(file) {
  return path.join(DATA_DIR, file);
}

function readJson(file) {
  const filePath = dataPath(file);

  if (!fs.existsSync(filePath)) {
    return [];
  }

  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function writeJson(file, data) {
  fs.writeFileSync(dataPath(file), JSON.stringify(data, null, 2));
}

function getData() {
  return {
    users: readJson(FILES.users),
    tenants: readJson(FILES.tenants),
    products: readJson(FILES.products),
    affiliations: readJson(FILES.affiliations),
    recommendations: readJson(FILES.recommendations),
    monetizations: readJson(FILES.monetizations),
    orders: readJson(FILES.orders)
  };
}

module.exports = {
  FILES,
  getData,
  readJson,
  writeJson
};

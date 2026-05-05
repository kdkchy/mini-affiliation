const { getData } = require("../dataStore");
const { findProduct, findUser, getDisplayName } = require("../domain");

function formatPercent(rate) {
  return Number((rate * 100).toFixed(2));
}

function printRecommendation(rec, users, products) {
  const user = findUser(users, rec.user_id);
  const product = findProduct(products, rec.product_id);

  console.log(`${rec.id}`);
  console.log(`Affiliate: ${getDisplayName(user, rec.user_id)}`);
  console.log(`Product: ${getDisplayName(product, rec.product_id)}`);
  console.log(`Content: ${rec.content}`);
  console.log(`Purchase Commission Rate: ${formatPercent(rec.purchase_commission_rate)}%`);
  console.log("");
}

function commandRecommendations() {
  const { recommendations, users, products } = getData();

  console.log("\nRecommendations:\n");

  if (recommendations.length === 0) {
    console.log("No recommendations yet.");
    return;
  }

  recommendations.forEach((rec) => printRecommendation(rec, users, products));
}

module.exports = {
  commandRecommendations
};

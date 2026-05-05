const { getData } = require("../dataStore");
const { findProduct, findUser, getDisplayName } = require("../domain");

function printMonetization(mon, users, products) {
  const affiliate = findUser(users, mon.affiliate_user_id);
  const buyer = findUser(users, mon.buyer_id);
  const product = findProduct(products, mon.product_id);

  console.log(`${mon.id}`);
  console.log(`Type: ${mon.type}`);
  console.log(`Affiliate: ${getDisplayName(affiliate, mon.affiliate_user_id)}`);
  if (mon.buyer_id) {
    console.log(`Buyer: ${getDisplayName(buyer, mon.buyer_id)}`);
  }
  console.log(`Product: ${getDisplayName(product, mon.product_id)}`);
  if (mon.search_query) {
    console.log(`Search Query: ${mon.search_query}`);
  }
  if (mon.order_id) {
    console.log(`Order: ${mon.order_id}`);
  }
  console.log(`Amount: $${mon.amount}`);
  console.log(`Status: ${mon.status}`);
  console.log(`Created At: ${mon.created_at}`);
  console.log("");
}

function commandMonetizations() {
  const { monetizations, users, products } = getData();

  console.log("\nMonetizations:\n");

  if (monetizations.length === 0) {
    console.log("No monetization records yet.");
    return;
  }

  monetizations.forEach((mon) => printMonetization(mon, users, products));
}

module.exports = {
  commandMonetizations
};

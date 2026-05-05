const { FILES, getData, writeJson } = require("../dataStore");
const { getDisplayName } = require("../domain");
const { createId } = require("../id");
const { searchProducts } = require("../searchEngine");

function printSearchRecommendation(rec) {
  console.log(`   - ${rec.id} by ${rec.affiliate_name}`);
  console.log(`     ${rec.content}`);
}

function printSearchRecommendations(recommendations) {
  if (recommendations.length === 0) {
    console.log("   Recommendations: No recommendation yet");
    return;
  }

  console.log("   Recommendations:");
  recommendations.forEach(printSearchRecommendation);
}

function printSearchResult(item, index) {
  console.log(`${index + 1}. ${item.product.name}`);
  console.log(`   Product ID: ${item.product.id}`);
  console.log(`   Tenant: ${getDisplayName(item.tenant, "Unknown Tenant")}`);
  console.log(`   Category: ${item.product.category}`);
  console.log(`   Price: $${item.product.price}`);
  console.log(`   Score: ${item.score.toFixed(2)}`);
  printSearchRecommendations(item.recommendations);
  console.log("");
}

function printSearchResults(results) {
  if (results.length === 0) {
    console.log("No products found.");
    return;
  }

  results.forEach(printSearchResult);
}

function createSearchCommission(query, item, recommendation) {
  return {
    id: createId("mon"),
    type: "search_commission",
    affiliate_user_id: recommendation.user_id,
    product_id: item.product.id,
    tenant_id: item.product.tenant_id,
    recommendation_id: recommendation.id,
    search_query: query,
    amount: Number((recommendation.click_commission ?? 0).toFixed(2)),
    currency: "USD",
    status: "pending",
    created_at: new Date().toISOString()
  };
}

function createSearchCommissions(query, results) {
  return results.flatMap((item) =>
    item.recommendations.map((recommendation) =>
      createSearchCommission(query, item, recommendation)
    )
  );
}

function saveSearchCommissions(query, results) {
  const commissions = createSearchCommissions(query, results);

  if (commissions.length === 0) {
    return commissions;
  }

  const { monetizations } = getData();
  writeJson(FILES.monetizations, monetizations.concat(commissions));
  return commissions;
}

function printSearchCommissionSummary(commissions) {
  if (commissions.length === 0) {
    return;
  }

  console.log(`Search commissions recorded: ${commissions.length}`);
}

function commandSearch(query) {
  if (!query) {
    console.error("Error: search query is required.");
    console.log('Example: node server.js search "best running shoes"');
    return;
  }

  const results = searchProducts(query);

  console.log(`\nSearch: ${query}`);
  console.log(`Total results: ${results.length}\n`);
  printSearchResults(results);
  printSearchCommissionSummary(saveSearchCommissions(query, results));
}

module.exports = {
  commandSearch
};

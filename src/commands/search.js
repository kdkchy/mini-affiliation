const { getDisplayName } = require("../domain");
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
}

module.exports = {
  commandSearch
};

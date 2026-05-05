const MiniSearch = require("minisearch");
const { getData } = require("./dataStore");
const {
  findProductRecommendations,
  findTenant,
  findUser,
  getDisplayName
} = require("./domain");

const SEARCH_FIELDS = [
  "name",
  "category",
  "description",
  "tenant_name",
  "recommendation_text"
];

const SEARCH_STORE_FIELDS = [
  "product_id",
  "tenant_id",
  "name",
  "category",
  "description",
  "tenant_name",
  "product",
  "tenant",
  "recommendations"
];

const SEARCH_BOOSTS = {
  name: 4,
  category: 3,
  description: 2,
  recommendation_text: 1,
  tenant_name: 1
};

function addAffiliateName(rec, users) {
  const affiliateUser = findUser(users, rec.user_id);

  return {
    ...rec,
    affiliate_name: getDisplayName(affiliateUser, "Unknown Affiliate")
  };
}

function buildRecommendationText(recommendations) {
  return recommendations
    .map((rec) => `${rec.title ?? ""} ${rec.content ?? ""} ${(rec.tags ?? []).join(" ")}`)
    .join(" ");
}

function buildProductSearchDocument(product, data) {
  const tenant = findTenant(data.tenants, product.tenant_id);
  const recommendations = findProductRecommendations(data.recommendations, product.id)
    .map((rec) => addAffiliateName(rec, data.users));

  return {
    id: product.id,
    product_id: product.id,
    tenant_id: tenant?.id ?? null,
    name: product.name,
    category: product.category,
    description: product.description,
    tenant_name: getDisplayName(tenant, "Unknown Tenant"),
    recommendation_text: buildRecommendationText(recommendations),
    product,
    tenant,
    recommendations
  };
}

function createSearchEngine() {
  const data = getData();
  const miniSearch = new MiniSearch({
    fields: SEARCH_FIELDS,
    storeFields: SEARCH_STORE_FIELDS,
    searchOptions: {
      boost: SEARCH_BOOSTS,
      fuzzy: 0.2,
      prefix: true
    }
  });

  miniSearch.addAll(
    data.products.map((product) => buildProductSearchDocument(product, data))
  );

  return miniSearch;
}

function searchProducts(query) {
  return createSearchEngine().search(query);
}

module.exports = {
  searchProducts
};

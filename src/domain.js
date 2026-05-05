function findById(items, id) {
  return items.find((item) => item.id === id);
}

function findUser(users, userId) {
  return findById(users, userId);
}

function findProduct(products, productId) {
  return findById(products, productId);
}

function findTenant(tenants, tenantId) {
  return findById(tenants, tenantId);
}

function findRecommendation(recommendations, recommendationId) {
  return findById(recommendations, recommendationId);
}

function findProductRecommendations(recommendations, productId) {
  return recommendations.filter((rec) => rec.product_id === productId);
}

function isAffiliateUser(user) {
  return user?.type === "affiliate_user";
}

function isBuyer(user) {
  return user?.type === "buyer";
}

function isActiveAffiliation(affiliation, userId, productId) {
  return (
    affiliation.user_id === userId &&
    affiliation.product_id === productId &&
    affiliation.status === "active"
  );
}

function findActiveAffiliation(affiliations, userId, productId) {
  return affiliations.find((affiliation) =>
    isActiveAffiliation(affiliation, userId, productId)
  );
}

function getDisplayName(entity, fallback) {
  return entity?.name ?? fallback;
}

module.exports = {
  findActiveAffiliation,
  findProduct,
  findProductRecommendations,
  findRecommendation,
  findTenant,
  findUser,
  getDisplayName,
  isAffiliateUser,
  isBuyer
};

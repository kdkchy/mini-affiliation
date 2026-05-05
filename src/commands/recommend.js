const { FILES, getData, writeJson } = require("../dataStore");
const {
  findActiveAffiliation,
  findProduct,
  findUser,
  isAffiliateUser
} = require("../domain");
const { createId } = require("../id");

function getRecommendInput(args) {
  return {
    userId: args.u,
    productId: args.p,
    content: args.r
  };
}

function splitTags(content) {
  return content.toLowerCase().split(/\s+/).filter(Boolean);
}

function createRecommendation(input) {
  return {
    id: createId("rec"),
    user_id: input.userId,
    product_id: input.productId,
    content: input.content,
    tags: splitTags(input.content),
    click_commission: 0.15,
    purchase_commission_rate: 0.08,
    created_at: new Date().toISOString()
  };
}

function validateRecommendInput(input) {
  if (input.userId && input.productId && input.content) {
    return true;
  }

  console.error("Error: missing required params.");
  console.log('Example: node server.js recommend u=user_aff_1 p=product_1 r="Good running shoes"');
  return false;
}

function validateRecommendUser(user, userId) {
  if (!user) {
    console.error(`Error: user not found: ${userId}`);
    return false;
  }

  if (!isAffiliateUser(user)) {
    console.error("Error: only affiliate_user can create recommendation.");
    return false;
  }

  return true;
}

function validateRecommendProduct(product, productId) {
  if (product) {
    return true;
  }

  console.error(`Error: product not found: ${productId}`);
  return false;
}

function validateRecommendAffiliation(affiliation) {
  if (affiliation) {
    return true;
  }

  console.error("Error: user does not have active affiliation for this product.");
  return false;
}

function getRecommendContext(data, input) {
  return {
    user: findUser(data.users, input.userId),
    product: findProduct(data.products, input.productId),
    affiliation: findActiveAffiliation(
      data.affiliations,
      input.userId,
      input.productId
    )
  };
}

function validateRecommendContext(context, input) {
  return (
    validateRecommendUser(context.user, input.userId) &&
    validateRecommendProduct(context.product, input.productId) &&
    validateRecommendAffiliation(context.affiliation)
  );
}

function addRecommendation(recommendations, recommendation) {
  recommendations.push(recommendation);
  writeJson(FILES.recommendations, recommendations);
}

function printRecommendationCreated(recommendation, user, product) {
  console.log("\nRecommendation created:");
  console.log(`ID: ${recommendation.id}`);
  console.log(`Affiliate User: ${user.name} (${user.id})`);
  console.log(`Product: ${product.name} (${product.id})`);
  console.log(`Content: ${recommendation.content}`);
  console.log("");
}

function commandRecommend(args) {
  const data = getData();
  const input = getRecommendInput(args);

  if (!validateRecommendInput(input)) {
    return;
  }

  const context = getRecommendContext(data, input);

  if (!validateRecommendContext(context, input)) {
    return;
  }

  const recommendation = createRecommendation(input);

  addRecommendation(data.recommendations, recommendation);
  printRecommendationCreated(recommendation, context.user, context.product);
}

module.exports = {
  commandRecommend
};

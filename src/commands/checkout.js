const { FILES, getData, writeJson } = require("../dataStore");
const {
  findProduct,
  findRecommendation,
  findTenant,
  findUser,
  getDisplayName,
  isBuyer
} = require("../domain");
const { createId } = require("../id");

function getCheckoutInput(args) {
  return {
    buyerId: args.u,
    productId: args.p,
    recommendationId: args.rec
  };
}

function validateCheckoutInput(input) {
  if (input.buyerId && input.productId) {
    return true;
  }

  console.error("Error: missing required params.");
  console.log("Example: node server.js checkout u=buyer_1 p=product_1");
  console.log("Example: node server.js checkout u=buyer_1 p=product_1 rec=rec_1");
  return false;
}

function validateBuyer(buyer, buyerId) {
  if (!buyer) {
    console.error(`Error: buyer not found: ${buyerId}`);
    return false;
  }

  if (!isBuyer(buyer)) {
    console.error("Error: only buyer can checkout.");
    return false;
  }

  return true;
}

function validateCheckoutProduct(product, productId) {
  if (product) {
    return true;
  }

  console.error(`Error: product not found: ${productId}`);
  return false;
}

function validateCheckoutRecommendationExists(recommendation, recommendationId) {
  if (recommendation) {
    return true;
  }

  console.error(`Error: recommendation not found: ${recommendationId}`);
  return false;
}

function validateRecommendationProduct(recommendation, product) {
  if (recommendation.product_id === product.id) {
    return true;
  }

  console.error("Error: recommendation does not belong to this product.");
  return false;
}

function validateCheckoutRecommendation(recommendation, input, product) {
  if (!input.recommendationId) {
    return true;
  }

  return (
    validateCheckoutRecommendationExists(recommendation, input.recommendationId) &&
    validateRecommendationProduct(recommendation, product)
  );
}

function getCheckoutContext(data, input) {
  const buyer = findUser(data.users, input.buyerId);
  const product = findProduct(data.products, input.productId);
  const recommendation = input.recommendationId
    ? findRecommendation(data.recommendations, input.recommendationId)
    : null;

  return {
    buyer,
    product,
    recommendation,
    tenant: product ? findTenant(data.tenants, product.tenant_id) : null
  };
}

function validateCheckoutContext(context, input) {
  return (
    validateBuyer(context.buyer, input.buyerId) &&
    validateCheckoutProduct(context.product, input.productId) &&
    validateCheckoutRecommendation(context.recommendation, input, context.product)
  );
}

function calculateCommissionAmount(product, recommendation) {
  if (!recommendation) {
    return 0;
  }

  return Number((product.price * recommendation.purchase_commission_rate).toFixed(2));
}

function createOrder(context) {
  return {
    id: createId("order"),
    type: context.recommendation ? "affiliate_purchase" : "normal_purchase",
    buyer_id: context.buyer.id,
    product_id: context.product.id,
    tenant_id: context.product.tenant_id,
    recommendation_id: context.recommendation?.id ?? null,
    affiliate_user_id: context.recommendation?.user_id ?? null,
    price: context.product.price,
    currency: "USD",
    created_at: new Date().toISOString()
  };
}

function createMonetization(context, order) {
  if (!context.recommendation) {
    return null;
  }

  return {
    id: createId("mon"),
    type: "purchase_commission",
    buyer_id: context.buyer.id,
    affiliate_user_id: context.recommendation.user_id,
    product_id: context.product.id,
    tenant_id: context.product.tenant_id,
    recommendation_id: context.recommendation.id,
    order_id: order.id,
    amount: calculateCommissionAmount(context.product, context.recommendation),
    currency: "USD",
    status: "pending",
    created_at: new Date().toISOString()
  };
}

function addOrder(orders, order) {
  orders.push(order);
  writeJson(FILES.orders, orders);
}

function addMonetization(monetizations, monetization) {
  if (!monetization) {
    return;
  }

  monetizations.push(monetization);
  writeJson(FILES.monetizations, monetizations);
}

function printCheckoutBase(order, context) {
  console.log("\nCheckout success.");
  console.log(`Type: ${order.type}`);
  console.log(`Order ID: ${order.id}`);
  console.log(`Buyer: ${context.buyer.name} (${context.buyer.id})`);
  console.log(`Product: ${context.product.name} (${context.product.id})`);
  console.log(`Tenant: ${getDisplayName(context.tenant, "Unknown Tenant")}`);
  console.log(`Price: $${context.product.price}`);
}

function printAffiliateCommission(context, monetization, users) {
  const affiliateUser = findUser(users, context.recommendation.user_id);

  console.log(`Recommendation: ${context.recommendation.id}`);
  console.log(`Affiliate: ${getDisplayName(affiliateUser, context.recommendation.user_id)}`);
  console.log(`Commission: $${monetization.amount}`);
  console.log(`Commission Status: ${monetization.status}`);
}

function printCheckoutResult(order, context, monetization, users) {
  printCheckoutBase(order, context);

  if (context.recommendation && monetization) {
    printAffiliateCommission(context, monetization, users);
  } else {
    console.log("Affiliate Commission: none");
  }

  console.log("");
}

function commandCheckout(args) {
  const data = getData();
  const input = getCheckoutInput(args);

  if (!validateCheckoutInput(input)) {
    return;
  }

  const context = getCheckoutContext(data, input);

  if (!validateCheckoutContext(context, input)) {
    return;
  }

  const order = createOrder(context);
  const monetization = createMonetization(context, order);

  addOrder(data.orders, order);
  addMonetization(data.monetizations, monetization);
  printCheckoutResult(order, context, monetization, data.users);
}

module.exports = {
  commandCheckout
};

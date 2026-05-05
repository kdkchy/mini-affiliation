const { getData } = require("../dataStore");
const { findTenant, getDisplayName } = require("../domain");

function printProduct(product, tenants) {
  const tenant = findTenant(tenants, product.tenant_id);

  console.log(`${product.id}`);
  console.log(`Name: ${product.name}`);
  console.log(`Category: ${product.category}`);
  console.log(`Tenant: ${getDisplayName(tenant, "Unknown Tenant")}`);
  console.log(`Price: $${product.price}`);
  console.log("");
}

function commandProducts() {
  const { products, tenants } = getData();

  console.log("\nProducts:\n");
  products.forEach((product) => printProduct(product, tenants));
}

module.exports = {
  commandProducts
};

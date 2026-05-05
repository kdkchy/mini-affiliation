# Affiliate CLI MVP

A simple Node.js CLI MVP for an affiliate product recommendation system.

The app uses JSON files in `data/` as storage. It supports product search, affiliate recommendations, buyer checkout, and monetization records for both recommendation exposure during search and completed purchases.

## Setup

Install dependencies:

```bash
npm install
```

Run the CLI:

```bash
node server.js help
```

You can also use:

```bash
npm start -- help
```

## Commands

### Show Help

```bash
node server.js help
```

Prints the available CLI commands.

### List Products

```bash
node server.js products
```

Shows all products with tenant, category, and price.

### Search Products

```bash
node server.js search "running shoes"
```

Searches products by product name, category, description, tenant name, and recommendation text.

If a product recommendation appears in the search result, the affiliate user receives a `search_commission`. The commission is saved into `data/monetizations.json`.

### Create Recommendation

```bash
node server.js recommend u=user_aff_1 p=product_1 r="Good running shoes for beginners"
```

Creates a recommendation for a product.

Rules:

- `u` must be an affiliate user.
- `p` must be an existing product.
- The affiliate user must have an active affiliation for the product.

This writes to `data/recommendations.json`.

### List Recommendations

```bash
node server.js recommendations
```

Shows all product recommendations, including affiliate, product, content, and purchase commission rate.

### Checkout Without Recommendation

```bash
node server.js checkout u=buyer_1 p=product_1
```

Creates a normal purchase order.

This writes to `data/orders.json`.

### Checkout With Recommendation

```bash
node server.js checkout u=buyer_1 p=product_1 rec=rec_1
```

Creates an affiliate purchase order and a `purchase_commission` monetization record.

Rules:

- `u` must be a buyer.
- `p` must be an existing product.
- `rec` must be an existing recommendation for that product.

This writes to:

- `data/orders.json`
- `data/monetizations.json`

### List Monetizations

```bash
node server.js monetizations
```

Shows monetization records, including:

- `search_commission`, created when a recommendation appears in search results.
- `purchase_commission`, created when a buyer purchases through a recommendation.

## Example Flow

Create a recommendation:

```bash
node server.js recommend u=user_aff_1 p=product_1 r="Reliable daily running shoes"
```

Search for a product:

```bash
node server.js search "running"
```

If recommendations appear in the results, search commissions are saved.

Checkout through a recommendation:

```bash
node server.js checkout u=buyer_1 p=product_1 rec=rec_1
```

View monetization records:

```bash
node server.js monetizations
```

## Data Files

- `data/users.json`: affiliate users and buyers.
- `data/tenants.json`: product owners/stores.
- `data/products.json`: products available for search and checkout.
- `data/affiliations.json`: active affiliate-product relationships.
- `data/recommendations.json`: affiliate recommendations.
- `data/orders.json`: purchase orders.
- `data/monetizations.json`: search and purchase commission records.

## Project Structure

```text
server.js
src/
  args.js
  dataStore.js
  domain.js
  id.js
  searchEngine.js
  commands/
    checkout.js
    help.js
    monetizations.js
    products.js
    recommend.js
    recommendations.js
    search.js
data/
```

## Notes

- This is a CLI MVP, not an HTTP server.
- JSON file storage is useful for local testing, but it is not concurrency-safe.
- `search`, `recommend`, and `checkout` can mutate data because they create monetization, recommendation, or order records.

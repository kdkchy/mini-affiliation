function printHelp() {
  console.log(`
Affiliate CLI MVP

Commands:

  node server.js search "best running shoes"

  node server.js recommend u=user_aff_1 p=product_1 r="Good running shoes for beginners"

  node server.js checkout u=buyer_1 p=product_1

  node server.js checkout u=buyer_1 p=product_1 rec=rec_1

  node server.js products

  node server.js recommendations

  node server.js monetizations
`);
}

module.exports = {
  printHelp
};

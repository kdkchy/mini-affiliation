const { parseArgs } = require("./src/args");
const { commandCheckout } = require("./src/commands/checkout");
const { printHelp } = require("./src/commands/help");
const { commandMonetizations } = require("./src/commands/monetizations");
const { commandProducts } = require("./src/commands/products");
const { commandRecommend } = require("./src/commands/recommend");
const { commandRecommendations } = require("./src/commands/recommendations");
const { commandSearch } = require("./src/commands/search");

function getCommandName(argv) {
  return argv[2];
}

function getCommandArgs(argv) {
  return argv.slice(3);
}

function runParsedCommand(command, rest) {
  switch (command) {
    case "search":
      commandSearch(rest.join(" "));
      break;

    case "recommend":
      commandRecommend(parseArgs(rest));
      break;

    case "checkout":
      commandCheckout(parseArgs(rest));
      break;

    case "products":
      commandProducts();
      break;

    case "recommendations":
      commandRecommendations();
      break;

    case "monetizations":
      commandMonetizations();
      break;

    case "help":
      printHelp();
      break;

    default:
      console.error(`Unknown command: ${command}`);
      printHelp();
      break;
  }
}

function main() {
  const command = getCommandName(process.argv);
  const rest = getCommandArgs(process.argv);

  if (!command) {
    printHelp();
    return;
  }

  runParsedCommand(command, rest);
}

main();
